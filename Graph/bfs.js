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


    bfs(start){
        if(!this.adjacencyList[start])return;

        let queue=[start];
        let visited = new Set();
        visited.add(start)

        while(queue.length>0){
            let current = queue.shift();
            console.log(current);
            for(let adjacent of this.adjacencyList[current]){
                if(!visited.has(adjacent)){
                    visited.add(adjacent);
                    queue.push(adjacent)
                }
            }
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

graph.bfs("C")

