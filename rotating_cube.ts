interface Point3D {
    x: number;
    y: number;
    z: number;
}
interface Point2D {
    x: number;
    y: number;
}

const canvas = document.getElementById("canvas");
const cubeVertices: Point3D[] = [
    { x: -240, y: -240, z: 0 },
    { x: 240, y: -240, z: 0 },
    { x: 240, y: 240, z: 0 },
    { x: -240, y: 240, z: 0 },
    { x: -240, y: -240, z: 480 },
    { x: 240, y: -240, z: 480 },
    { x: 240, y: 240, z: 480 },
    { x: -240, y: 240, z: 480 },
];

const cubeEdges: Array<[number, number]> = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
];

let rotationX = 0;
let rotationY = 0;

function draw() {
    if (!(canvas instanceof HTMLCanvasElement)) {
        return;
    }
    canvas.height = window.innerHeight;
    canvas.width = window.innerWidth;

    const ctx = canvas.getContext("2d");
    if (!(ctx instanceof CanvasRenderingContext2D)) {
        return;
    }
    //CenterX and centerY center of the screen
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    let cube2d: Point2D[] = [];
    cubeVertices.forEach((point) => {
        const rotated = rotatePoint(point);
        cube2d.push(project(rotated));
    });

    cubeEdges.forEach(([a, b]) => {
        const p1 = cube2d[a];
        const p2 = cube2d[b];

        ctx.beginPath();
        ctx.strokeStyle = "white";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.moveTo(centerX + p1!.x, centerY + p1!.y);
        ctx.lineTo(centerX + p2!.x, centerY + p2!.y);
        ctx.stroke();
    });
}
//draw();

function project(point: Point3D) {
    const focalLength = 500;
    const scale = focalLength / (focalLength + point.z);

    return {
        x: scale * point.x,
        y: scale * point.y,
    };
}

function rotatePoint(point: Point3D): Point3D {
    // move cube so it rotates around its center
    const center = { x: 0, y: 0, z: 240 };

    let x = point.x - center.x;
    let y = point.y - center.y;
    let z = point.z - center.z;

    // rotate around X axis
    const cosX = Math.cos(rotationX);
    const sinX = Math.sin(rotationX);
    let y1 = y * cosX - z * sinX;
    let z1 = y * sinX + z * cosX;

    // rotate around Y axis
    const cosY = Math.cos(rotationY);
    const sinY = Math.sin(rotationY);
    let x2 = x * cosY + z1 * sinY;
    let z2 = -x * sinY + z1 * cosY;

    return {
        x: x2 + center.x,
        y: y1 + center.y,
        z: z2 + center.z,
    };
}

function animate() {
    rotationX += 0.01;
    rotationY += 0.015;
    draw();
    requestAnimationFrame(animate);
}

animate();
