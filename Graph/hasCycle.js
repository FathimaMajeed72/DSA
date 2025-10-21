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


function  hasCycle(graph){

        let visited = new Set();

        function dfs(vertex,parent){
                visited.add(vertex);
                for(let neighbor of graph.adjacencyList[vertex]){
                        if(!visited.has(neighbor)){
                            if(dfs(neighbor,vertex)) return true
                        }else if(neighbor!==parent){
                            return true;
                        }
                    }  
                return false;
        }


        for(let vertex in graph.adjacencyList){
            if(!visited.has(vertex)){
                if(dfs(vertex,null)) return true
            }
            
        }

        return false
    }    



let graph = new Graph();

graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");
graph.addVertex("D");


graph.addEdge("A","B");
graph.addEdge("B","C");
graph.addEdge("C","D");
graph.addEdge("A","D");



graph.print()

console.log(hasCycle(graph))

