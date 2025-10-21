class Graph{
    constructor(){
        this.adjacencyList={};
    }
    addVertex(vertex){
        if(!this.adjacencyList[vertex]){
            this.adjacencyList[vertex]=new Set()
        }
    }
    addEdge(v1,v2){
        if(!this.adjacencyList[v1]) this.addVertex(v1)
        if(!this.adjacencyList[v2]) this.addVertex(v2)

        this.adjacencyList[v1].add(v2)
        this.adjacencyList[v2].add(v1)
    }
    print(){
        for(let vertex in this.adjacencyList){
            console.log(`${vertex}=>${[...this.adjacencyList[vertex]].join(" ")}`)
        }
    }
}




function shortestPath(graph,start,end){

     if(!graph.adjacencyList[start]||!graph.adjacencyList[end]){
            console.log("start or end vertex not found in graph");
            return
        }

    function bfs(start){
        let visited = new Set();
        let parent = {}
        let queue=[start];
        visited.add(start);

        while(queue.length>0){
            let current = queue.shift();

            if(current===end){
                let path = [end];

                while(path[0]!==start){
                    path.unshift(parent[path[0]])
                }
                return path.join("<=>");
            }


            for(let adjacent of graph.adjacencyList[current]){
                if(!visited.has(adjacent)){
                    visited.add(adjacent);
                    parent[adjacent]=current
                    queue.push(adjacent)
                }
            }
        }
    }

    return bfs(start)
}

let graph = new Graph();

graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");
graph.addVertex("D");

graph.addEdge("A","B");
graph.addEdge("A","C");
graph.addEdge("B","D");
graph.addEdge("C","D");
graph.addEdge("B","C");

graph.print()

let shortpath = shortestPath(graph,"A","C");
console.log(shortpath)



