"use strict";

// Distances are local horizontal metres, matching the campus geometry builder.
window.CampusWalkNetwork = (() => {
  const MX = 91150, MY = 110950;
  const xy = ([lon,lat]) => [(lon+92.4575)*MX,(lat-35.0753)*MY];
  const distance = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);

  function create(data) {
    const positions = data.nodes.map(xy);
    const links = data.nodes.map(()=>[]);
    const branches = data.nodes.map(()=>new Set());
    const lengths = data.edges.map(([a,b,directed])=>{
      const length = distance(positions[a],positions[b]);
      links[a].push([b,length]);
      if (!directed) links[b].push([a,length]);
      branches[a].add(b);
      branches[b].add(a);
      return length;
    });
    function coordinate(edge,t) {
      const [a,b] = data.edges[edge], p=data.nodes[a], q=data.nodes[b];
      return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
    }
    function nearest(point) {
      if (!point || !point.every(Number.isFinite)) return null;
      const p=xy(point);
      let best=Infinity, edge=-1, fraction=0;
      for (let i=0;i<data.edges.length;i++) {
        const [a,b]=data.edges[i], start=positions[a], end=positions[b];
        const dx=end[0]-start[0],dy=end[1]-start[1];
        const t=Math.max(0,Math.min(1,((p[0]-start[0])*dx+(p[1]-start[1])*dy)/(dx*dx+dy*dy)));
        const d=(p[0]-start[0]-dx*t)**2+(p[1]-start[1]-dy*t)**2;
        if (d<best) {best=d;edge=i;fraction=t;}
      }
      return edge<0 ? null : {edge,t:fraction,distance:Math.sqrt(best),coordinate:coordinate(edge,fraction)};
    }

    function route(startPoint,endPoint,buildingId) {
      const start=nearest(startPoint);
      if (!start || start.distance>25) return null;
      let ends;
      if (buildingId) {
        ends=data.approaches[buildingId];
      } else {
        const end=nearest(endPoint);
        if(end && end.distance<=25) ends=[[end.edge,end.t,end.distance]];
      }
      if (!ends?.length) return null;
      const cost=new Float64Array(positions.length).fill(Infinity);
      const previous=new Int32Array(positions.length).fill(-1);
      // Sorted by descending cost so the cheapest entry is popped from the end.
      // The campus frontier is small, even on a complete traversal.
      const queue=[];
      function improve(vertex,weight,parent) {
        if (weight>=cost[vertex]) return;
        cost[vertex]=weight;
        previous[vertex]=parent;
        let low=0,high=queue.length;
        while(low<high){
          const mid=(low+high)>>>1;
          if(queue[mid][1]>weight)low=mid+1;else high=mid;
        }
        queue.splice(low,0,[vertex,weight]);
      }
      const [first,last,oneway]=data.edges[start.edge];
      if (!oneway || start.t===0) improve(first,start.t*lengths[start.edge],-1);
      improve(last,(1-start.t)*lengths[start.edge],-1);
      while(queue.length){
        const [node,weight]=queue.pop();
        if(weight!==cost[node])continue;
        for(const [next,len] of links[node])improve(next,weight+len,node);
      }
      let best=Infinity, bestVertex=-1, destination=null;
      function consider(part,endEdge,t,gap,vertex) {
        // The gap ranks equally near approaches; it never becomes a fabricated
        // segment or a portion of the reported walking distance.
        if(part+gap>=best || !Number.isFinite(part))return;
        best=part+gap;bestVertex=vertex;destination={endEdge,t,gap,part};
      }
      for(const [endEdge,t,gap] of ends) {
        const [a,b,directed]=data.edges[endEdge], len=lengths[endEdge];
        if(start.edge===endEdge && (!directed||start.t<=t))consider(Math.abs(t-start.t)*len,endEdge,t,gap,-1);
        consider(cost[a]+t*len,endEdge,t,gap,a);
        if(!directed || t===1)consider(cost[b]+(1-t)*len,endEdge,t,gap,b);
      }
      if(!destination)return null;
      const middle=[];
      for(let n=bestVertex;n!==-1;n=previous[n])middle.push(n);
      const coordinates=[start.coordinate], junctions=[];
      function append(point){
        if(distance(xy(point),xy(coordinates[coordinates.length-1]))>.001)coordinates.push(point);
        return coordinates.length-1;
      }
      for(const n of middle.reverse()){
        const index=append(data.nodes[n]);
        if(index>0 && branches[n].size>=3)junctions.push(index);
      }
      const lastIndex=append(coordinate(destination.endEdge,destination.t));
      if(junctions[junctions.length-1]===lastIndex)junctions.pop();
      return {coordinates,junctions,distance:destination.part,startGap:start.distance,endGap:destination.gap};
    }
    return {data,nearest,route};
  }
  return {create};
})();
