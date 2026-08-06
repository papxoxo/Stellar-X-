import os
import shutil

PROJECT_ROOT = os.path.abspath('.')
SRC = os.path.join(PROJECT_ROOT, 'src')

# 1. Remove root PROJECT_ARCHITECTURE_AUDIT.md (canonical is docs/architecture/ARCHITECTURE_AUDIT.md)
root_audit = os.path.join(PROJECT_ROOT, 'PROJECT_ARCHITECTURE_AUDIT.md')
if os.path.exists(root_audit):
    os.remove(root_audit)
    print("Removed duplicate root audit file: PROJECT_ARCHITECTURE_AUDIT.md")

# 2. Remove src/frontend/components/CinematicLaunchSequence.tsx (canonical is inside group mission cinematics)
dup_cinematic = os.path.join(SRC, 'frontend', 'components', 'CinematicLaunchSequence.tsx')
if os.path.exists(dup_cinematic):
    os.remove(dup_cinematic)
    print("Removed duplicate component: src/frontend/components/CinematicLaunchSequence.tsx")

# 3. Remove src/shared/graphics/iss/ (canonical is inside group mission visualizations)
dup_iss = os.path.join(SRC, 'shared', 'graphics', 'iss')
if os.path.exists(dup_iss):
    shutil.rmtree(dup_iss)
    print("Removed duplicate directory: src/shared/graphics/iss/")

print("Duplicate cleanup complete.")
