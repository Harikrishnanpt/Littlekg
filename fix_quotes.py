import os
path = 'src/components/GalaxyWordRescue3D.jsx'
with open(path, 'r') as f:
    content = f.read()
fixed = content.replace('\\`', '`').replace('\\$', '$')
with open(path, 'w') as f:
    f.write(fixed)
