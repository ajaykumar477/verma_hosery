import bpy
import bmesh
import math
import random
from pathlib import Path
from mathutils import Vector

random.seed(71)

ROOT = Path(__file__).resolve().parents[2]
BLEND_PATH = str(ROOT / "assets" / "blender" / "verma_wholesale_showroom_realistic.blend")
GLB_PATH = str(ROOT / "public" / "models" / "verma-showroom-realistic.glb")

# Rebuild the shop as one deterministic Blender scene. The original character
# GLB is intentionally a separate, unchanged asset.
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
for datablocks in (bpy.data.meshes, bpy.data.curves, bpy.data.materials, bpy.data.cameras, bpy.data.lights):
    for datablock in list(datablocks):
        if datablock.users == 0:
            datablocks.remove(datablock)

scene = bpy.context.scene
scene.unit_settings.system = "METRIC"
scene.render.engine = "BLENDER_EEVEE"
scene.render.resolution_x = 1500
scene.render.resolution_y = 1000
scene.render.resolution_percentage = 68
scene.render.image_settings.file_format = "PNG"
scene.render.film_transparent = False
scene.view_settings.view_transform = "AgX"
scene.view_settings.look = "AgX - Medium High Contrast"
scene.view_settings.exposure = -0.45

world = bpy.data.worlds.new("Overcast daylight outside the shop") if not bpy.data.worlds else bpy.data.worlds[0]
scene.world = world
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (0.54, 0.57, 0.55, 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.45


def make_material(name, color, roughness=0.72, metallic=0.0, alpha=1.0):
    material = bpy.data.materials.new(name)
    material.diffuse_color = (*color, alpha)
    material.use_nodes = True
    shader = material.node_tree.nodes.get("Principled BSDF")
    shader.inputs["Base Color"].default_value = (*color, 1)
    shader.inputs["Roughness"].default_value = roughness
    shader.inputs["Metallic"].default_value = metallic
    shader.inputs["Alpha"].default_value = alpha
    if "clothing" in name.lower() or "garment" in name.lower():
        if "Sheen Weight" in shader.inputs:
            shader.inputs["Sheen Weight"].default_value = 0.32
        if "Sheen Roughness" in shader.inputs:
            shader.inputs["Sheen Roughness"].default_value = 0.82
        noise = material.node_tree.nodes.new("ShaderNodeTexNoise")
        noise.name = name + " fine cotton grain"
        noise.inputs["Scale"].default_value = 165.0
        noise.inputs["Detail"].default_value = 2.0
        noise.inputs["Roughness"].default_value = 0.68
        bump = material.node_tree.nodes.new("ShaderNodeBump")
        bump.name = name + " soft fibre relief"
        bump.inputs["Strength"].default_value = 0.14
        bump.inputs["Distance"].default_value = 0.009
        material.node_tree.links.new(noise.outputs["Fac"], bump.inputs["Height"])
        material.node_tree.links.new(bump.outputs["Normal"], shader.inputs["Normal"])
    if alpha < 1:
        material.surface_render_method = "DITHERED"
    return material


mats = {
    "white": make_material("Painted white plaster", (0.82, 0.81, 0.77), 0.86),
    "warm_white": make_material("Warm white counter laminate", (0.89, 0.88, 0.83), 0.45),
    "floor": make_material("Polished grey shop tile", (0.39, 0.39, 0.37), 0.31),
    "tile_light": make_material("Light grey floor tile", (0.53, 0.53, 0.50), 0.3),
    "tile_dark": make_material("Alternate grey floor tile", (0.43, 0.44, 0.42), 0.33),
    "blue": make_material("Signboard blue", (0.025, 0.24, 0.77), 0.46),
    "ink": make_material("Printed dark ink", (0.065, 0.08, 0.09), 0.74),
    "steel": make_material("Brushed shutter steel", (0.39, 0.43, 0.44), 0.38, 0.45),
    "glass": make_material("Storefront safety glass", (0.72, 0.83, 0.85), 0.2, 0.06, 0.18),
    "frame": make_material("Aluminium door frames", (0.61, 0.64, 0.63), 0.33, 0.6),
    "denim": make_material("Folded denim blue clothing", (0.10, 0.25, 0.42), 0.88),
    "indigo": make_material("Deep indigo clothing", (0.075, 0.13, 0.28), 0.88),
    "rose": make_material("Rose cotton clothing", (0.64, 0.24, 0.31), 0.9),
    "blush": make_material("Blush knit clothing", (0.76, 0.42, 0.48), 0.9),
    "cream_cloth": make_material("Cream cotton clothing", (0.82, 0.73, 0.56), 0.92),
    "sage": make_material("Sage green clothing", (0.31, 0.48, 0.37), 0.9),
    "teal": make_material("Teal clothing", (0.10, 0.39, 0.43), 0.9),
    "plum": make_material("Plum clothing", (0.37, 0.22, 0.39), 0.9),
    "mustard": make_material("Mustard clothing", (0.68, 0.43, 0.14), 0.9),
    "charcoal": make_material("Charcoal clothing", (0.12, 0.14, 0.16), 0.92),
    "seam": make_material("Garment fold highlight", (0.73, 0.70, 0.63), 0.9),
    "poly": make_material("Clear garment packaging", (0.73, 0.78, 0.77), 0.26, 0.0, 0.42),
    "dark_poly": make_material("Dark printed package", (0.15, 0.18, 0.22), 0.58),
    "light": make_material("Cool white ceiling diffuser", (0.94, 0.95, 0.91), 0.32),
}
cloth_palette = [mats[key] for key in ("denim", "indigo", "rose", "blush", "cream_cloth", "sage", "teal", "plum", "mustard", "charcoal")]


def cube(name, loc, dims, material, bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = dims
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if material:
        obj.data.materials.append(material)
    if bevel > 0:
        mod = obj.modifiers.new("Soft shop-worn edges", "BEVEL")
        mod.width = bevel
        mod.segments = 2
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
    return obj


def cylinder(name, loc, radius, depth, material, rotation=(0, 0, 0), vertices=24):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=loc, rotation=rotation)
    obj = bpy.context.object
    obj.name = name
    if material:
        obj.data.materials.append(material)
    return obj


def make_text(name, body, loc, size, material, rotation=(math.pi / 2, 0, 0), align="CENTER", font=None):
    curve = bpy.data.curves.new(name + " lettering", type="FONT")
    curve.body = body
    curve.size = size
    curve.align_x = align
    curve.extrude = 0.001
    if font:
        curve.font = font
    obj = bpy.data.objects.new(name, curve)
    scene.collection.objects.link(obj)
    obj.location = loc
    obj.rotation_euler = rotation
    curve.materials.append(material)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    bpy.ops.object.convert(target="MESH")
    obj.select_set(False)
    return bpy.context.object


def folded_cloth_layer(name, center, dimensions, material, phase):
    """A thin, softly folded sheet with rounded corners and a mapped weave."""
    depth, width, thickness = dimensions
    nx, ny = 11, 9
    grid_size = nx * ny
    vertices = []
    vertex_uvs = []
    for layer in range(2):
        for j in range(ny):
            v = j / (ny - 1)
            y = (v - 0.5) * width
            for i in range(nx):
                u = i / (nx - 1)
                x = (u - 0.5) * depth
                corner = max(0.0, abs(2.0 * u - 1.0) - 0.72) * max(0.0, abs(2.0 * v - 1.0) - 0.72)
                x *= 1.0 - 0.22 * corner
                y *= 1.0 - 0.22 * corner
                body_fold = 0.006 * math.sin(u * math.pi * 3.0 + phase) * math.sin(v * math.pi * 2.0 - phase * 0.7)
                cross_fold = 0.0035 * math.cos(v * math.pi * 8.0 + phase) * math.sin(u * math.pi * 1.5)
                crease = 0.007 * math.exp(-((u - (0.38 + 0.05 * math.sin(phase))) / 0.055) ** 2)
                edge_curl = 0.005 * math.sin(u * math.pi * 4.0 + phase) * abs(2.0 * v - 1.0) ** 5
                displacement = body_fold + cross_fold + crease + edge_curl
                z = thickness * 0.5 + displacement if layer == 0 else -thickness * 0.5 + displacement * 0.22
                vertices.append((x, y, z))
                vertex_uvs.append((u, v))

    faces = []
    for j in range(ny - 1):
        for i in range(nx - 1):
            a = j * nx + i
            b = a + 1
            d = a + nx
            c = d + 1
            faces.append((a, b, c, d))
            faces.append((a + grid_size, d + grid_size, c + grid_size, b + grid_size))

    boundary = list(range(nx))
    boundary.extend(j * nx + nx - 1 for j in range(1, ny))
    boundary.extend((ny - 1) * nx + i for i in range(nx - 2, -1, -1))
    boundary.extend(j * nx for j in range(ny - 2, 0, -1))
    for index, a in enumerate(boundary):
        b = boundary[(index + 1) % len(boundary)]
        faces.append((a, a + grid_size, b + grid_size, b))

    mesh = bpy.data.meshes.new(name + " draped fabric mesh")
    mesh.from_pydata(vertices, [], faces)
    mesh.materials.append(material)
    uv_layer = mesh.uv_layers.new(name="UVMap")
    for polygon in mesh.polygons:
        polygon.use_smooth = True
        for loop_index in polygon.loop_indices:
            vertex_index = mesh.loops[loop_index].vertex_index % grid_size
            uv_layer.data[loop_index].uv = vertex_uvs[vertex_index]
    mesh.update()
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    obj.location = center
    obj.rotation_euler.z = random.uniform(-0.035, 0.035)
    return obj


def folded_pile(name, x, y, base_z, width, depth, side, palette_index, layers=3):
    """Stack loose folded cotton and knit pieces with soft edges and real folds."""
    for layer in range(layers):
        material = cloth_palette[(palette_index + layer * 3) % len(cloth_palette)]
        cx = x - side * (0.015 + 0.025 * (layer % 2))
        cy = y + (0.025 if layer % 2 else -0.018)
        cz = base_z + 0.038 + layer * 0.067
        cloth_depth = depth * (0.96 if layer == 0 else 0.87)
        cloth_width = width * (0.96 if layer == 0 else 0.88)
        thickness = 0.068 + random.uniform(-0.008, 0.008)
        folded_cloth_layer(
            name + " folded fabric %d" % (layer + 1),
            (cx, cy, cz),
            (cloth_depth, cloth_width, thickness),
            material,
            random.uniform(0.0, math.tau),
        )


def make_shirt(name, center_x, center_y, base_z, width, height, material):
    """Create a softly bowed, wrinkled T-shirt shell facing down the aisle."""
    profile = [
        (-0.18, 0.98), (-0.37, 0.79), (-0.27, 0.53), (-0.18, 0.63),
        (-0.18, 0.08), (0.18, 0.08), (0.18, 0.63), (0.27, 0.53),
        (0.37, 0.79), (0.18, 0.98), (0.10, 0.98), (0.0, 0.86), (-0.10, 0.98),
    ]
    thickness = 0.035
    radial_steps = 5
    edge_steps = 4
    surface_center = (0.0, 0.56)
    vertices = []
    vertex_uvs = []
    vertex_cache = {}
    faces = []
    outer_ring = []

    def add_vertex(px, pz, y):
        point = (center_x + px * width, y, base_z + pz * height)
        key = tuple(round(value, 7) for value in point)
        if key not in vertex_cache:
            vertex_cache[key] = len(vertices)
            vertices.append(point)
            vertex_uvs.append(((px + 0.4) / 0.8, pz))
        return vertex_cache[key]

    for edge_index, point_a in enumerate(profile):
        point_b = profile[(edge_index + 1) % len(profile)]
        front_grid = []
        back_grid = []
        for radial_index in range(radial_steps + 1):
            radius = radial_index / radial_steps
            front_row = []
            back_row = []
            for edge_step in range(edge_steps + 1):
                along_edge = edge_step / edge_steps
                edge_x = point_a[0] * (1.0 - along_edge) + point_b[0] * along_edge
                edge_z = point_a[1] * (1.0 - along_edge) + point_b[1] * along_edge
                px = surface_center[0] + (edge_x - surface_center[0]) * radius
                pz = surface_center[1] + (edge_z - surface_center[1]) * radius
                wrinkle = radius * (
                    0.009 * math.sin(pz * 31.0 + px * 12.0)
                    * math.sin(px * 36.0 - pz * 8.0)
                    + 0.004 * math.cos(pz * 57.0 + px * 17.0)
                )
                torso_bow = 0.018 * max(0.0, 1.0 - abs(px) / 0.39) * math.sin(math.pi * pz) ** 2
                front_y = center_y - thickness * 0.5 - torso_bow + wrinkle
                back_y = center_y + thickness * 0.5 + torso_bow - wrinkle
                front_row.append(add_vertex(px, pz, front_y))
                back_row.append(add_vertex(px, pz, back_y))
            front_grid.append(front_row)
            back_grid.append(back_row)

        for radial_index in range(radial_steps):
            for edge_step in range(edge_steps):
                a = front_grid[radial_index][edge_step]
                b = front_grid[radial_index][edge_step + 1]
                c = front_grid[radial_index + 1][edge_step + 1]
                d = front_grid[radial_index + 1][edge_step]
                faces.append((a, b, c, d))
                a = back_grid[radial_index][edge_step]
                b = back_grid[radial_index][edge_step + 1]
                c = back_grid[radial_index + 1][edge_step + 1]
                d = back_grid[radial_index + 1][edge_step]
                faces.append((a, d, c, b))

        for edge_step in range(edge_steps):
            outer_ring.append((front_grid[-1][edge_step], back_grid[-1][edge_step]))

    for index, (front_a, back_a) in enumerate(outer_ring):
        front_b, back_b = outer_ring[(index + 1) % len(outer_ring)]
        faces.append((front_a, back_a, back_b, front_b))

    mesh = bpy.data.meshes.new(name + " fabric mesh")
    mesh.from_pydata(vertices, [], faces)
    bm = bmesh.new()
    bm.from_mesh(mesh)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(mesh)
    bm.free()
    uv_layer = mesh.uv_layers.new(name="UVMap")
    for polygon in mesh.polygons:
        polygon.use_smooth = True
        for loop_index in polygon.loop_indices:
            uv_layer.data[loop_index].uv = vertex_uvs[mesh.loops[loop_index].vertex_index]
    mesh.materials.append(material)
    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    return obj


def rod_between(name, start, end, radius, material):
    start = Vector(start)
    end = Vector(end)
    direction = end - start
    obj = cylinder(name, (start + end) / 2, radius, direction.length, material, vertices=8)
    obj.rotation_euler = direction.to_track_quat("Z", "Y").to_euler()
    return obj


def make_hanger(name, x, y, z):
    wire = mats["frame"]
    rod_between(name + " left arm", (x - 0.16, y, z + 0.07), (x, y, z - 0.035), 0.012, wire)
    rod_between(name + " right arm", (x, y, z - 0.035), (x + 0.16, y, z + 0.07), 0.012, wire)
    rod_between(name + " hook", (x, y, z - 0.035), (x, y, z + 0.16), 0.012, wire)


# The shop is long and narrow, with a clear centre aisle and stock on both walls.
cube("Shop floor slab", (0, 0, -0.16), (9.5, 14.4, 0.32), mats["floor"], 0.04)
cube("Rear shop wall", (0, 7.05, 2.5), (9.25, 0.24, 5.0), mats["white"])
cube("Left shop wall", (-4.52, 0.2, 2.5), (0.24, 13.7, 5.0), mats["white"])
cube("Right shop wall", (4.52, 0.2, 2.5), (0.24, 13.7, 5.0), mats["white"])

# White commercial facade and an English-only sign above the real shop entrance.
cube("Shopfront upper white wall", (0, -6.88, 4.65), (9.1, 0.35, 1.05), mats["white"])
cube("Shopfront left pier", (-4.26, -6.88, 1.8), (0.58, 0.4, 4.65), mats["white"])
cube("Shopfront right pier", (4.26, -6.88, 1.8), (0.58, 0.4, 4.65), mats["white"])
cube("English-only blue shop sign", (0, -7.09, 4.28), (8.1, 0.16, 1.15), mats["blue"], 0.035)
make_text("English business name", "VERMA READYMADE GARMENTS", (0, -7.19, 4.38), 0.37, mats["light"])
make_text("English shop categories", "HOSIERY  ·  READYMADE  ·  WHOLESALE", (0, -7.19, 4.03), 0.115, mats["light"])

# Bright interior glass panels and a rolling shutter recreate the layered frontage.
cube("Storefront left fixed glass", (-2.32, -6.68, 1.78), (3.3, 0.055, 3.18), mats["glass"])
cube("Storefront right fixed glass", (2.32, -6.68, 1.78), (3.3, 0.055, 3.18), mats["glass"])
cube("Storefront centre door glass", (0, -6.64, 1.76), (1.2, 0.05, 3.1), mats["glass"])
for x in (-3.95, -0.63, 0.63, 3.95):
    cube("Front aluminium mullion", (x, -6.73, 1.78), (0.075, 0.14, 3.2), mats["frame"], 0.012)
for z in (0.2, 3.34):
    cube("Front aluminium rail", (0, -6.73, z), (7.92, 0.14, 0.09), mats["frame"], 0.012)
shutter = bpy.data.objects.new("RollupShutter", None)
scene.collection.objects.link(shutter)
shutter.location = (0, -6.82, 0)
for i in range(14):
    slat = cube("Shutter_Slat_%02d" % (i + 1), (0, -6.83, 0.17 + i * 0.17), (7.1, 0.11, 0.145), mats["steel"], 0.014)
    slat.parent = shutter
    slat.matrix_parent_inverse = shutter.matrix_world.inverted()
for x in (-3.62, 3.62):
    guide = cube("Roller shutter side guide", (x, -6.79, 1.42), (0.09, 0.16, 2.8), mats["frame"], 0.012)

# Footpath and entrance steps, matching the raised pavement in the storefront photo.
cube("Street pavement", (0, -8.6, -0.13), (13.2, 3.4, 0.22), mats["tile_dark"])
cube("Entrance lower step", (0, -7.55, 0.00), (8.3, 0.72, 0.2), mats["tile_light"], 0.035)
cube("Entrance upper step", (0, -7.06, 0.13), (7.9, 0.38, 0.16), mats["warm_white"], 0.025)

# A grey tiled floor reflects the rows of ceiling lights down the aisle.
for ix in range(9):
    for iy in range(13):
        x = -4.0 + ix * 0.99
        y = -6.18 + iy * 1.08
        material = mats["tile_light"] if (ix + iy) % 2 == 0 else mats["tile_dark"]
        cube("Floor tile %02d-%02d" % (ix, iy), (x, y, 0.018), (0.96, 1.05, 0.035), material, 0.014)

# Both side walls carry shelves of folded garments in varied wholesale colours.
for side in (-1, 1):
    x = side * 3.84
    for z in (0.48, 1.3, 2.12, 2.94, 3.76, 4.45):
        cube("Wall stock shelf", (x, 0.18, z), (0.92, 12.4, 0.11), mats["warm_white"], 0.018)
        for bay in range(16):
            y = -5.48 + bay * 0.73
            palette_index = (bay * 3 + int(z * 7) + (2 if side > 0 else 0)) % len(cloth_palette)
            folded_pile(
                "Folded apparel %s-%02d-%02d" % ("R" if side > 0 else "L", int(z * 10), bay + 1),
                x - side * 0.08,
                y,
                z + 0.06,
                0.54 + (bay % 3) * 0.045,
                0.62,
                side,
                palette_index,
                layers=3,
            )

# Long white glass-topped service counters create the aisle shown in the interior photo.
for side in (-1, 1):
    x = side * 2.65
    cube("Long white service counter", (x, -0.25, 0.72), (1.35, 9.4, 1.42), mats["warm_white"], 0.04)
    cube("Counter glass top", (x, -0.25, 1.47), (1.42, 9.45, 0.11), mats["light"], 0.025)
    for bay in range(11):
        y = -4.55 + bay * 0.82
        palette_index = (bay + (1 if side > 0 else 4)) % len(cloth_palette)
        folded_pile("Counter folded clothing display", x, y, 1.53, 0.5, 0.58, side, palette_index, layers=2)

# Hanging T-shirts and metal hangers sit above the right-hand display counter.
for rail_y in (-4.5, -2.5, -0.5, 1.5, 3.5, 5.2):
    cylinder("Apparel hanger rail", (3.28, rail_y, 3.55), 0.035, 1.7, mats["frame"], rotation=(0, math.pi / 2, 0), vertices=16)
    for j in range(4):
        x = 2.58 + j * 0.45
        material = cloth_palette[(j + int(rail_y * 3)) % len(cloth_palette)]
        make_hanger("Wire hanger", x, rail_y - 0.07, 3.42)
        make_shirt("Hanging T-shirt", x, rail_y, 2.62, 0.47, 0.8, material)

# Rear checkout / wholesale desk with folded clothing and an open ledger.
cube("Rear sales desk cabinet", (0, 5.45, 0.9), (5.35, 1.05, 1.66), mats["warm_white"], 0.04)
cube("Rear desk top", (0, 5.4, 1.8), (5.55, 1.15, 0.12), mats["light"], 0.035)
for index, x in enumerate((-1.95, -0.85, 0.25, 1.35, 2.25)):
    folded_pile("Wholesale apparel on rear desk", x, 5.15, 1.87, 0.7, 0.72, 1, index * 2, layers=3)
cube("Sales ledger cover", (-2.2, 4.85, 1.93), (0.74, 0.46, 0.09), mats["blue"], 0.018)
cube("Ledger pages", (-2.2, 4.85, 1.985), (0.64, 0.38, 0.02), mats["light"], 0.005)

# Narrow ceiling slats, bright rectangular panels, and small fans match the real interior.
for y in (-5.2, -3.0, -0.8, 1.4, 3.6, 5.8):
    cube("Ceiling panel light frame", (0, y, 4.72), (6.7, 0.85, 0.08), mats["frame"], 0.025)
    cube("Bright rectangular ceiling diffuser", (0, y, 4.67), (6.4, 0.68, 0.035), mats["light"], 0.016)
for y in (-1.65, 3.1):
    cylinder("Ceiling fan hub", (0, y, 4.5), 0.11, 0.14, mats["frame"], vertices=20)
    for angle in (0, math.pi / 2, math.pi, math.pi * 1.5):
        blade = cube("Ceiling fan blade", (math.cos(angle) * 0.57, y + math.sin(angle) * 0.57, 4.49), (0.78, 0.13, 0.035), mats["light"], 0.02)
        blade.rotation_euler.z = angle


def area_light(name, loc, target, power, color, size):
    data = bpy.data.lights.new(name, "AREA")
    data.energy = power
    data.color = color
    data.shape = "DISK"
    data.size = size
    obj = bpy.data.objects.new(name, data)
    scene.collection.objects.link(obj)
    obj.location = loc
    direction = Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat("-Z", "Y").to_euler()
    return obj


area_light("Daylight over the entrance", (0, -8.5, 6.5), (0, 1.0, 1.5), 850, (1.0, 0.91, 0.79), 6.5)
area_light("Soft aisle daylight", (0, -0.5, 4.42), (0, 1.0, 0.6), 480, (0.86, 0.9, 1.0), 5.0)
area_light("Rear counter daylight", (0, 5.0, 4.42), (0, 5.3, 1.0), 360, (1.0, 0.9, 0.75), 4.2)

# Batch static props by material to keep the web model light on draw calls.
mesh_batches = {}
for obj in list(scene.objects):
    if obj.type != "MESH" or obj.name.startswith("Shutter_Slat_"):
        continue
    material_name = obj.data.materials[0].name if obj.data.materials else "Unpainted"
    mesh_batches.setdefault(material_name, []).append(obj)

for material_name, objects in mesh_batches.items():
    if len(objects) < 2:
        continue
    bpy.ops.object.select_all(action="DESELECT")
    for obj in objects:
        obj.select_set(True)
    bpy.context.view_layer.objects.active = objects[0]
    bpy.ops.object.join()
    bpy.context.object.name = "Shop batch · " + material_name

# Exterior preview camera faces the real-world shop frontage from the pavement.
camera_data = bpy.data.cameras.new("Shop exterior camera")
camera = bpy.data.objects.new("Shop exterior camera", camera_data)
scene.collection.objects.link(camera)
camera.location = (0, -20.0, 6.15)
target = Vector((0, -1.0, 2.6))
camera.rotation_euler = (target - camera.location).to_track_quat("-Z", "Y").to_euler()
camera_data.lens = 39
scene.camera = camera

for screen in bpy.data.screens:
    for area in screen.areas:
        if area.type == "VIEW_3D":
            area.spaces.active.region_3d.view_perspective = "CAMERA"

# Save a separate Blender source variant with the shutter down, then export only
# the meshes used by the website. The existing source model remains untouched.
bpy.ops.wm.save_as_mainfile(filepath=BLEND_PATH)

bpy.ops.object.select_all(action="DESELECT")
for obj in scene.objects:
    if obj.type == "MESH":
        obj.select_set(True)
bpy.context.view_layer.objects.active = next((obj for obj in scene.objects if obj.type == "MESH"), None)
bpy.ops.export_scene.gltf(
    filepath=GLB_PATH,
    export_format="GLB",
    use_selection=True,
    export_apply=True,
    export_cameras=False,
    export_lights=False,
    export_yup=True,
)
print("SHOWROOM_BUILD_COMPLETE", BLEND_PATH, GLB_PATH)
