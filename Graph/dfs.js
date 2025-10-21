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


    dfs(start,visited=new Set()){
        if(!this.adjacencyList[start]) return;
        console.log(start);
        visited.add(start);
        for(let adjacent of this.adjacencyList[start]){
            if(!visited.has(adjacent)){
                this.dfs(adjacent,visited)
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


graph.dfs("C")

