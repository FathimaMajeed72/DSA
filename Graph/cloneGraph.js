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


function cloneGraph(graph,start){
    let clonedGraph = new Graph()
    let visited = new Set();

    function dfs(vertex){
        if(visited.has(vertex)) return;
        visited.add(vertex);
        clonedGraph.addVertex(vertex);

        for(let adjacent of graph.adjacencyList[vertex]){

                clonedGraph.addVertex(adjacent);
                clonedGraph.addEdge(vertex,adjacent);
                dfs(adjacent)
        }
    }

    dfs(start);
    return clonedGraph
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

let newGraph = cloneGraph(graph,"A");

console.log("======new Graph======");

newGraph.print()