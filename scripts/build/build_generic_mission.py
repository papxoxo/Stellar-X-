import os
import shutil

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')

groups = ['group-a', 'group-b', 'group-c']

for grp in groups:
    mission_dir = os.path.join(SRC_DIR, 'groups', grp, 'missions', 'mission-1-stellar-voyage')
    
    # Create subdirectories
    content_dir = os.path.join(mission_dir, 'content')
    aira_dir = os.path.join(mission_dir, 'aira')
    cinematics_dir = os.path.join(mission_dir, 'cinematics')
    visualizations_dir = os.path.join(mission_dir, 'visualizations', 'iss')
    environment_dir = os.path.join(mission_dir, 'environment')
    
    for d in [content_dir, aira_dir, cinematics_dir, visualizations_dir, environment_dir]:
        os.makedirs(d, exist_ok=True)
        
    # Copy CinematicLaunchSequence.tsx if available in frontend/components
    src_cinematic = os.path.join(SRC_DIR, 'frontend', 'components', 'CinematicLaunchSequence.tsx')
    if os.path.exists(src_cinematic):
        shutil.copy(src_cinematic, os.path.join(cinematics_dir, 'CinematicLaunchSequence.tsx'))
        
    # Copy ISS files from shared/graphics/iss if available
    src_iss_obj = os.path.join(SRC_DIR, 'shared', 'graphics', 'iss', 'ISSObjects.tsx')
    src_iss_tl = os.path.join(SRC_DIR, 'shared', 'graphics', 'iss', 'ISSTimeline.ts')
    if os.path.exists(src_iss_obj):
        shutil.copy(src_iss_obj, os.path.join(visualizations_dir, 'ISSObjects.tsx'))
    if os.path.exists(src_iss_tl):
        shutil.copy(src_iss_tl, os.path.join(visualizations_dir, 'ISSTimeline.ts'))

print("Generic mission directories and physical copies populated for all groups.")
