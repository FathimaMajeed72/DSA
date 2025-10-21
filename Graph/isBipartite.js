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



function isBipartite(graph){

    let color = {};
    let group1=[];
    let group2=[];

    for(let vertex in graph.adjacencyList){
        if(color[vertex]===undefined){
            color[vertex]=0;

            let queue = [vertex];


            while(queue.length>0){
                let current = queue.shift();

                for(let adjacent of graph.adjacencyList[current]){
                    if(color[adjacent]===undefined){

                        color[adjacent]= 1-color[current];
                        queue.push(adjacent)

                    }else if(color[adjacent]===color[current]){
                        return false;
                    }
                }
            }
        }

        
    }

    //return true;

    for(let vertex in color){
        if(color[vertex]===0){
            group1.push(vertex)
        }else{
            group2.push(vertex)
        }
    }

    return {group1,group2}
}

let graph = new Graph();

graph.addVertex("A");
graph.addVertex("B");
graph.addVertex("C");
graph.addVertex("D");

graph.addEdge("A","B");
// graph.addEdge("A","C");
// graph.addEdge("B","D");
graph.addEdge("C","D");
// graph.addEdge("B","C");

graph.print()

console.log(isBipartite(graph))