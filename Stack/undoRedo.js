class UndoRedo{
    constructor(){
        this.redoStack=[];
        this.undoStack=[];
        this.content="";
    }
    undo(){
        if (this.undoStack.length === 0) return;
        this.redoStack.push(this.content)
        this.content=this.undoStack.pop();
    }
    redo(){
        if (this.redoStack.length === 0) return;
        this.undoStack.push(this.content)
        this.content=this.redoStack.pop();
    }
    write(text){
        this.undoStack.push(this.content);
        this.content=text;
        this.redoStack=[]
    }
}


const ur = new UndoRedo();
ur.write("A");
console.log(ur.content)
ur.write("AB");
console.log(ur.content)
ur.undo();
console.log(ur.content)
ur.redo();
console.log(ur.content)
ur.write("ABC");
console.log(ur.content)
ur.write("ABCD");
console.log(ur.content)
ur.write("ABCDE");
console.log(ur.content)
ur.undo();
console.log(ur.content)
ur.undo();
console.log(ur.content)
ur.write("ABCF");
console.log(ur.content)
ur.redo();
console.log(ur.content)
ur.undo();
console.log(ur.content)
ur.undo();
console.log(ur.content)
ur.undo();
console.log(ur.content)
