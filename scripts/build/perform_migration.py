import os
import shutil
import re

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')

def ensure_dir(path):
    os.makedirs(path, exist_ok=True)

print("Starting Migration Script...")

# Step 1: Create Target Directories
target_dirs = [
    os.path.join(SRC_DIR, 'frontend', 'pages'),
    os.path.join(SRC_DIR, 'frontend', 'components'),
    os.path.join(SRC_DIR, 'frontend', 'overlay'),
    os.path.join(SRC_DIR, 'engine'),
    os.path.join(SRC_DIR, 'shared', 'graphics'),
    os.path.join(SRC_DIR, 'shared', 'store'),
    os.path.join(SRC_DIR, 'types'),
    os.path.join(SRC_DIR, 'utils'),
    os.path.join(SRC_DIR, 'assets'),
    os.path.join(SRC_DIR, 'services'),
    os.path.join(SRC_DIR, 'hooks'),
    os.path.join(SRC_DIR, 'groups', 'group-a', 'missions', 'mission-1-stellar-voyage'),
    os.path.join(SRC_DIR, 'groups', 'group-b', 'missions', 'mission-1-stellar-voyage'),
    os.path.join(SRC_DIR, 'groups', 'group-c', 'missions', 'mission-1-stellar-voyage')
]

for d in target_dirs:
    ensure_dir(d)

# Step 2: Move files to new locations
moves = []

# Move Types
if os.path.exists(os.path.join(SRC_DIR, 'missions', 'types.ts')):
    shutil.move(os.path.join(SRC_DIR, 'missions', 'types.ts'), os.path.join(SRC_DIR, 'types', 'mission.ts'))

# Move Store
if os.path.exists(os.path.join(SRC_DIR, 'store', 'gameStore.ts')):
    shutil.move(os.path.join(SRC_DIR, 'store', 'gameStore.ts'), os.path.join(SRC_DIR, 'shared', 'store', 'gameStore.ts'))

# Move Pages
if os.path.exists(os.path.join(SRC_DIR, 'pages')):
    for item in os.listdir(os.path.join(SRC_DIR, 'pages')):
        s = os.path.join(SRC_DIR, 'pages', item)
        d = os.path.join(SRC_DIR, 'frontend', 'pages', item)
        if os.path.isfile(s):
            shutil.move(s, d)

# Move Components
if os.path.exists(os.path.join(SRC_DIR, 'components')):
    for item in os.listdir(os.path.join(SRC_DIR, 'components')):
        s = os.path.join(SRC_DIR, 'components', item)
        d = os.path.join(SRC_DIR, 'frontend', 'components', item)
        if os.path.isfile(s):
            shutil.move(s, d)

# Move Overlay
if os.path.exists(os.path.join(SRC_DIR, 'overlay')):
    for item in os.listdir(os.path.join(SRC_DIR, 'overlay')):
        s = os.path.join(SRC_DIR, 'overlay', item)
        d = os.path.join(SRC_DIR, 'frontend', 'overlay', item)
        if os.path.isfile(s):
            shutil.move(s, d)

# Move Graphics to shared/graphics
if os.path.exists(os.path.join(SRC_DIR, 'graphics')):
    for item in os.listdir(os.path.join(SRC_DIR, 'graphics')):
        s = os.path.join(SRC_DIR, 'graphics', item)
        d = os.path.join(SRC_DIR, 'shared', 'graphics', item)
        if os.path.exists(d):
            if os.path.isdir(d):
                shutil.rmtree(d)
            else:
                os.remove(d)
        shutil.move(s, d)

# Physical copies of Stellar Voyage for Group A, B, C
stellar_src = os.path.join(SRC_DIR, 'missions', 'stellar-voyage', 'index.ts')
if os.path.exists(stellar_src):
    shutil.copy(stellar_src, os.path.join(SRC_DIR, 'groups', 'group-a', 'missions', 'mission-1-stellar-voyage', 'index.ts'))
    shutil.copy(stellar_src, os.path.join(SRC_DIR, 'groups', 'group-b', 'missions', 'mission-1-stellar-voyage', 'index.ts'))
    shutil.copy(stellar_src, os.path.join(SRC_DIR, 'groups', 'group-c', 'missions', 'mission-1-stellar-voyage', 'index.ts'))

# Group Configs and Mission Stubs
for grp in ['group-a', 'group-b', 'group-c']:
    src_cfg = os.path.join(SRC_DIR, 'course', grp, 'config.ts')
    dst_cfg = os.path.join(SRC_DIR, 'groups', grp, 'config.ts')
    if os.path.exists(src_cfg):
        shutil.copy(src_cfg, dst_cfg)
        
    src_m_dir = os.path.join(SRC_DIR, 'course', grp, 'missions')
    if os.path.exists(src_m_dir):
        for m in os.listdir(src_m_dir):
            if m != 'stellar-voyage':
                s_path = os.path.join(src_m_dir, m)
                d_path = os.path.join(SRC_DIR, 'groups', grp, 'missions', m)
                if os.path.isdir(s_path):
                    if os.path.exists(d_path):
                        shutil.rmtree(d_path)
                    shutil.copytree(s_path, d_path)

print("Files moved and copied successfully.")
