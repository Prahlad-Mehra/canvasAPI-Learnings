document.body.style.cursor = "crosshair";

let selected: boolean = false;
let selectedref: number | null = null;
let selectedStartPos: { x: number; y: number } | null = null;
let selectedOld: rect | null | undefined = null;

const btn = document.getElementById("btn");
if (btn != null && btn instanceof HTMLButtonElement) {
    btn.addEventListener("click", () => {
        selected = selected !== true;
        console.log(`selected = ${selected}`);

        if (selected) document.body.style.cursor = "default";
        else document.body.style.cursor = "crosshair";
    });
} else {
    alert("there is a error in btn logic");
}

const canvas = document.getElementById("canvas");
if (!canvas) throw new Error("canvas is null");
if (!(canvas instanceof HTMLCanvasElement))
    throw new Error("canvas is not part of HTMLCanvasElement");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const ctx = canvas.getContext("2d");
if (!(ctx instanceof CanvasRenderingContext2D))
    throw new Error("ctx is not part of CanvasRendringContext2D");
ctx.strokeStyle = "white";
ctx.lineWidth = 3;

type pramblue = "#139df3";
let pramcolor: pramblue = "#139df3";
type strokeColour = "white" | pramblue | "black";
interface rect {
    startPos: {
        x: number;
        y: number;
    };
    endPos: {
        x: number;
        y: number;
    };
    color: strokeColour;
}

let sceneNode: rect[] = [];

let startRef: { x: number; y: number } | null = null;
//let currentRef: {x:number;y:number}|null = null;
let endref: { x: number; y: number } | null = null;

const handleMove = (e: MouseEvent) => {
    if (selected) {
        if (selectedref === null) {
            return;
        }
        if (selectedref === -1) return;
        //[x]: implement the handleMove selected logic
        if (selectedStartPos === undefined) {
            console.log("selectedStartPos is undefined");
            return;
        }
        if (selectedStartPos === null) {
            console.log("selectedstartPos is null");
            return;
        }
        let diffX = e.clientX - selectedStartPos.x;
        let diffY = e.clientY - selectedStartPos.y;

        let old = sceneNode[selectedref];
        if (!old) {
            console.log("why old is undefined?");
            return;
        }
        sceneNode[selectedref] = {
            startPos: {
                x: (selectedOld?.startPos.x ?? 0) + diffX,
                y: (selectedOld?.startPos.y ?? 0) + diffY,
            },
            endPos: {
                x: (selectedOld?.endPos.x ?? 0) + diffX,
                y: (selectedOld?.endPos.y ?? 0) + diffY,
            },
            color: pramcolor,
        };

        return;
    }

    endref = {
        x: e.clientX,
        y: e.clientY,
    };
    if (startRef == null || endref == null) return;
    let node: rect = {
        startPos: startRef,
        endPos: endref,
        color: "white",
    };
    sceneNode[sceneNode.length - 1] = node;
};
canvas.addEventListener("mousedown", (event) => {
    canvas.addEventListener("mousemove", handleMove);
    endref = null;

    if (selected === true) {
        selectedref = checkHit(sceneNode, event.clientX, event.clientY);
        if (selectedref === -1) return;
        console.log(selectedref);
        //[x]: implement the mousedown selected logic
        selectedStartPos = { x: event.clientX, y: event.clientY };
        if (selectedref !== null) {
            selectedOld = sceneNode[selectedref];
        }

        return;
    }
    sceneNode.push({
        startPos: { x: 0, y: 0 },
        endPos: { x: 0, y: 0 },
        color: "black",
    });

    startRef = {
        x: event.clientX,
        y: event.clientY,
    };
});
canvas.addEventListener("mouseup", (event) => {
    canvas.removeEventListener("mousemove", handleMove);
    if (selected === true) {
        //[x]: implement the mouseup selected logic
        if (selectedStartPos === undefined) {
            console.log("selectedStartPos is undefined");
            return;
        }
        if (selectedStartPos === null) {
            console.log("selectedstartPos is null");
            return;
        }

        let diffX = event.clientX - selectedStartPos.x;
        let diffY = event.clientY - selectedStartPos.y;

        if (selectedref === null) {
            console.log("wtf is wrong with selectedref , why is that null?");
            return;
        }

        let old = sceneNode[selectedref];
        if (!old) {
            console.log("old is undefined in mouseUp function?");
            return;
        }

        sceneNode[selectedref] = {
            startPos: {
                x: (selectedOld?.startPos.x ?? 0) + diffX,
                y: (selectedOld?.startPos.y ?? 0) + diffY,
            },
            endPos: {
                x: (selectedOld?.endPos.x ?? 0) + diffX,
                y: (selectedOld?.endPos.y ?? 0) + diffY,
            },
            color: "white",
        };
        //gotta null all those selection related variables.
        selectedStartPos = null;
        selectedref = null;
        selectedOld = null;

        return;
    }

    if (startRef == null || endref == null) return;
    let node: rect = {
        startPos: startRef,
        endPos: endref,
        color: "white",
    };
    sceneNode[sceneNode.length - 1] = node;
    startRef = null;
    endref = null;
});

function draw() {
    sceneNode.forEach((rect) => {
        if (ctx) {
            ctx.strokeStyle = rect.color;
            if (rect.color === pramcolor) ctx.setLineDash([10, 6]);

            ctx.strokeRect(
                rect.startPos.x,
                rect.startPos.y,
                rect.endPos.x - rect.startPos.x,
                rect.endPos.y - rect.startPos.y,
            );
            ctx.setLineDash([]);
        }
    });
}

function animate() {
    ctx?.clearRect(0, 0, window.innerWidth, window.innerHeight);
    draw();
    requestAnimationFrame(animate);
}
animate();

function checkHit(arr: rect[], x: number, y: number): number {
    if (arr.length === 0) return -1;

    for (let i = arr.length - 1; i >= 0; i--) {
        const current = arr[i];

        if (current === undefined) continue;

        const leftX = Math.min(current.startPos.x, current.endPos.x);
        const rightX = Math.max(current.startPos.x, current.endPos.x);
        const leftY = Math.min(current.startPos.y, current.endPos.y);
        const rightY = Math.max(current.startPos.y, current.endPos.y);
        if (x >= leftX && x <= rightX && y >= leftY && y <= rightY) {
            return i;
        }
    }

    return -1;
}
