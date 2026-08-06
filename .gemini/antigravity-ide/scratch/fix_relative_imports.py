import os
import shutil
import re

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')

# Move ISSMission files to src/shared/graphics/iss/
iss_src = os.path.join(SRC_DIR, 'missions', 'ISSMission')
iss_dst = os.path.join(SRC_DIR, 'shared', 'graphics', 'iss')
if os.path.exists(iss_src):
    os.makedirs(iss_dst, exist_ok=True)
    for f in os.listdir(iss_src):
        s = os.path.join(iss_src, f)
        d = os.path.join(iss_dst, f)
        if os.path.isfile(s):
            shutil.move(s, d)

# Clean up empty missions directory if exists
if os.path.exists(os.path.join(SRC_DIR, 'missions')):
    shutil.rmtree(os.path.join(SRC_DIR, 'missions'))

print("Moved ISSMission to src/shared/graphics/iss/")

# Fix imports in all files under src/
all_files = []
for root, dirs, files in os.walk(SRC_DIR):
    for f in files:
        if f.endswith(('.ts', '.tsx')):
            all_files.append(os.path.join(root, f))

for filepath in all_files:
    rel_path = os.path.relpath(filepath, SRC_DIR).replace('\\', '/')
    file_dir = os.path.dirname(filepath)

    with open(filepath, 'r', encoding='utf-8') as fp:
        content = fp.read()

    new_content = content

    # Specific fixes based on file location
    if rel_path.startswith('frontend/components/'):
        new_content = new_content.replace("'../store/gameStore'", "'../../shared/store/gameStore'")
        new_content = new_content.replace('"../store/gameStore"', '"../../shared/store/gameStore"')
        new_content = new_content.replace("'../utils/audio'", "'../../utils/audio'")
        new_content = new_content.replace('"../utils/audio"', '"../../utils/audio"')
        new_content = new_content.replace("'../utils/splineRegistry'", "'../../utils/splineRegistry'")
        new_content = new_content.replace('"../utils/splineRegistry"', '"../../utils/splineRegistry"')
        new_content = new_content.replace("'../missions/types'", "'../../types/mission'")
        new_content = new_content.replace('"../missions/types"', '"../../types/mission"')
        new_content = new_content.replace("'../engine/", "'../../engine/")
        new_content = new_content.replace('"../engine/', '"../../engine/')

    elif rel_path.startswith('frontend/pages/'):
        new_content = new_content.replace("'../store/gameStore'", "'../../shared/store/gameStore'")
        new_content = new_content.replace('"../store/gameStore"', '"../../shared/store/gameStore"')
        new_content = new_content.replace("'../graphics/environment/", "'../../shared/graphics/environment/")
        new_content = new_content.replace('"../graphics/environment/', '"../../shared/graphics/environment/')
        new_content = new_content.replace("'../engine/GroupPathwayManager'", "'../../engine/GroupPathwayManager'")
        new_content = new_content.replace('"../engine/GroupPathwayManager"', '"../../engine/GroupPathwayManager"')
        new_content = new_content.replace("'../engine/MissionRegistry'", "'../../engine/MissionRegistry'")
        new_content = new_content.replace('"../engine/MissionRegistry"', '"../../engine/MissionRegistry"')
        new_content = new_content.replace("'../utils/audio'", "'../../utils/audio'")
        new_content = new_content.replace('"../utils/audio"', '"../../utils/audio"')

    elif 'missions/mission-1-stellar-voyage/index.ts' in rel_path:
        new_content = new_content.replace("'../types'", "'../../../../types/mission'")
        new_content = new_content.replace('"../types"', '"../../../../types/mission"')

    elif rel_path.startswith('shared/graphics/'):
        new_content = new_content.replace("'../../engine/", "'../../../engine/")
        new_content = new_content.replace('"../../engine/', '"../../../engine/')
        new_content = new_content.replace("'../../missions/ISSMission/", "'../iss/")
        new_content = new_content.replace('"../../missions/ISSMission/', '"../iss/')

    elif rel_path == 'shared/store/gameStore.ts':
        new_content = new_content.replace("'../engine/MissionRegistry'", "'../../engine/MissionRegistry'")
        new_content = new_content.replace('"../engine/MissionRegistry"', '"../../engine/MissionRegistry"')
        new_content = new_content.replace("'../engine/GroupPathwayManager'", "'../../engine/GroupPathwayManager'")
        new_content = new_content.replace('"../engine/GroupPathwayManager"', '"../../engine/GroupPathwayManager"')
        new_content = new_content.replace("'../missions/types'", "'../../types/mission'")
        new_content = new_content.replace('"../missions/types"', '"../../types/mission"')

    elif rel_path.startswith('engine/'):
        new_content = new_content.replace("'../missions/ISSMission/ISSTimeline'", "'../shared/graphics/iss/ISSTimeline'")
        new_content = new_content.replace('"../missions/ISSMission/ISSTimeline"', '"../shared/graphics/iss/ISSTimeline"')
        new_content = new_content.replace("'../graphics/", "'../shared/graphics/")
        new_content = new_content.replace('"../graphics/', '"../shared/graphics/')

    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as fp:
            fp.write(new_content)
        print(f"Fixed: {rel_path}")

print("Path fix completed.")
