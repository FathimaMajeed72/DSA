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
    deleteVertex(vertex){
        if(!this.adjacencyList[vertex]) return;

        for(let adjacent in this.adjacencyList){
            this.deleteEdge(vertex,adjacent)
        }

        delete this.adjacencyList[vertex]
    }
    deleteEdge(v1,v2){
        this.adjacencyList[v1].delete(v2)
        this.adjacencyList[v2].delete(v1)
    }
    print(){
        for(let vertex in this.adjacencyList){
            console.log(`${vertex}=>${[...this.adjacencyList[vertex]].join(" ")}`)
        }
    }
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

graph.deleteVertex("D");

console.log("After Deletion of vertex D")

graph.print()


console.log("After Deletion of Edge AC")

graph.deleteEdge("A","C")



graph.print()

