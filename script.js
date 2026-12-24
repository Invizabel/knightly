let focal_distance = 30;

let canvas_width = 128;
let canvas_height = 64;

let start_x = 0;
let start_y = 0;
let end_x = 0;
let end_y = 0;

let angle_x = 180;
let angle_y = 90;
let angle_z = 0;
let scale_x = 1;
let scale_y = 1;
let scale_z = 1;
let translate_x = 0;
let translate_y = 0;
let translate_z = 0;

let cube = [[1,1,1],[1,1,2],[1,2,1],[1,2,2],[2,1,1],[2,1,2],[2,2,1],[2,2,2]];
let edges = [[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]];

let mini_map = [[[1,1,1,1],
                 [1,1,1,1],
                 [1,1,1,1],
                 [1,1,1,1],
                
                 [1,1,1,1],
                 [1,0,0,1],
                 [1,0,0,1],
                 [1,1,1,1],
            
                 [1,1,1,1],
                 [1,0,0,1],
                 [1,0,0,1],
                 [1,1,1,1]]];


let generate_cubes = [];
let generate_edges = [];
for (let i = 0; i < mini_map.length; i++)
{
    for (let j = 0; j < mini_map[i].length; j++)
    {
        for (let k = 0; k < mini_map[i][j].length; k++)
        {
            if (mini_map[i][j][k] == 1)
            {
                for (let c = 0; c < cube.length; c++)
                {
                    generate_cubes.push([cube[c][0]+i+1,cube[c][1]+j+1,cube[c][2]+k+1]);
                }
                
                for (let e = 0; e < edges.length; e++)
                {
                    generate_edges.push([edges[e][0] + generate_cubes.length - 8, edges[e][1] + generate_cubes.length - 8]);
                }
            }
        }
    }
}

console.log(generate_cubes.length);

function mean(data)
{
    return sum(data) / data.length;
}

function radians(data)
{
    return data * (Math.PI / 180);
}

function sum(data)
{
    let out = 0;
    for (let i = 0; i < data.length; i++)
    {
        out += data[i];
    }
    return out;
}

function affine(data)
{
    let out = [];

    // Convert angles to radians
    let theta_x = radians(angle_x);
    let theta_y = radians(angle_y);
    let theta_z = radians(angle_z);

    let center_x = [];
    let center_y = [];
    let center_z = [];
    
    // Find center
    for (let i = 0; i < data.length; i++)
    {
        center_x.push(data[i][0]);
        center_y.push(data[i][1]);
        center_z.push(data[i][2]);
    }

    let cx = mean(center_x);
    let cy = mean(center_y);
    let cz = mean(center_z);

    for (let i = 0; i < data.length; i++)
    {
        let x = data[i][0] - cx;
        let y = data[i][1] - cy;
        let z = data[i][2] - cz;
        
         // Rotation matrices
        let rx = [[1, 0, 0], [0, Math.cos(theta_x), -Math.sin(theta_x)], [0, Math.sin(theta_x), Math.cos(theta_x)]];
        let ry = [[Math.cos(theta_y), 0, Math.sin(theta_y)], [0, 1, 0], [-Math.sin(theta_y), 0, Math.cos(theta_y)]];
        let rz = [[Math.cos(theta_z), -Math.sin(theta_z), 0], [Math.sin(theta_z), Math.cos(theta_z), 0], [0, 0, 1]];

         // Apply scaling
        let sx = x * scale_x;
        let sy = y * scale_y;
        let sz = z * scale_z;

        // Rotate around x
        let x1 = rx[0][0]*sx + rx[0][1]*sy + rx[0][2]*sz;
        let y1 = rx[1][0]*sx + rx[1][1]*sy + rx[1][2]*sz;
        let z1 = rx[2][0]*sx + rx[2][1]*sy + rx[2][2]*sz;

        // Rotate around y
        let x2 = ry[0][0]*x1 + ry[0][1]*y1 + ry[0][2]*z1;
        let y2 = ry[1][0]*x1 + ry[1][1]*y1 + ry[1][2]*z1;
        let z2 = ry[2][0]*x1 + ry[2][1]*y1 + ry[2][2]*z1;

        // Rotate around z
        let x3 = rz[0][0]*x2 + rz[0][1]*y2 + rz[0][2]*z2;
        let y3 = rz[1][0]*x2 + rz[1][1]*y2 + rz[1][2]*z2;
        let z3 = rz[2][0]*x2 + rz[2][1]*y2 + rz[2][2]*z2;

        // Apply translation
        out.push([x3 + cx + translate_x, y3 + cy + translate_y, z3 + cz + translate_z]);
    }

    return out;
}

function project(x,y,z,focal_distance)
{
    let screen_x = Math.floor(focal_distance * x);
    let screen_y = Math.floor(focal_distance * y);

    return [screen_x, screen_y];
}

function draw(focal_distance)
{
    let temp_cube = affine(generate_cubes);
    let start_projected = [];
    let end_projected = [];

    for (let i = 0; i < generate_edges.length; i++)
    {
        let start = temp_cube[generate_edges[i][0]];
        let end = temp_cube[generate_edges[i][1]];
    
        let start_point = project(start[0], start[1], start[2], focal_distance);
        let end_point = project(end[0], end[1], end[2], focal_distance);

        start_projected.push(start_point);
        end_projected.push(end_point);
    }
    
    return [start_projected, end_projected]
}

function main()
{
    let canvas = document.getElementById("myCanvas");
    let context = canvas.getContext("2d");
    
    context.clearRect(0, 0, canvas.width, canvas.height);

    let projected = draw(focal_distance);
    
    for (let i = 0; i < projected[0].length; i++)
    {
        let start_projected = projected[0];
        let end_projected = projected[1];
        
        start_x = start_projected[i][0];
        start_y = start_projected[i][1];
        end_x = end_projected[i][0];
        end_y = end_projected[i][1];

        context.beginPath();
        context.moveTo(start_x, start_y);
        context.lineTo(end_x, end_y);
        context.stroke();
    }

    requestAnimationFrame(main);
}

document.addEventListener("keydown", (event) => {

    if (event.code === "ArrowRight")
    {
        angle_y += 5;
        translate_x += 0.5;

    }

    else if (event.code === "ArrowLeft")
    {
        angle_y -= 5;
        translate_x -= 0.5;
    }

    else if (event.code === "ArrowUp")
    {
        focal_distance += 1;
    }

    else if (event.code === "ArrowDown")
    {
        focal_distance -= 1;
    }
});

main();