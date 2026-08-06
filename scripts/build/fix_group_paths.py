import os

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')

groups = ['group-a', 'group-b', 'group-c']

for grp in groups:
    m_dir = os.path.join(SRC_DIR, 'groups', grp, 'missions', 'mission-1-stellar-voyage')
    
    # Fix content/introduction.ts, quizzes.ts, truthOrBluff.ts
    for cfile in ['introduction.ts', 'quizzes.ts', 'truthOrBluff.ts']:
        fp = os.path.join(m_dir, 'content', cfile)
        if os.path.exists(fp):
            with open(fp, 'r', encoding='utf-8') as f:
                c = f.read()
            c = c.replace("'../../../../types/mission'", "'../../../../../types/mission'")
            c = c.replace('"../../../../types/mission"', '"../../../../../types/mission"')
            with open(fp, 'w', encoding='utf-8') as f:
                f.write(c)
                
    # Fix Mission.tsx
    fp_m = os.path.join(m_dir, 'Mission.tsx')
    if os.path.exists(fp_m):
        with open(fp_m, 'r', encoding='utf-8') as f:
            c = f.read()
        c = c.replace("'../../../../shared/", "'../../../../../shared/")
        c = c.replace('"../../../../shared/', '"../../../../../shared/')
        c = c.replace("'../../../../frontend/", "'../../../../../frontend/")
        c = c.replace('"../../../../frontend/', '"../../../../../frontend/')
        with open(fp_m, 'w', encoding='utf-8') as f:
            f.write(c)

    # Fix config.ts
    fp_cfg = os.path.join(m_dir, 'config.ts')
    if os.path.exists(fp_cfg):
        with open(fp_cfg, 'r', encoding='utf-8') as f:
            c = f.read()
        c = c.replace("'../../../../types/mission'", "'../../../../types/mission'")
        with open(fp_cfg, 'w', encoding='utf-8') as f:
            f.write(c)

    # Fix ISSObjects.tsx & ISSTimeline.ts
    fp_obj = os.path.join(m_dir, 'visualizations', 'iss', 'ISSObjects.tsx')
    if os.path.exists(fp_obj):
        with open(fp_obj, 'r', encoding='utf-8') as f:
            c = f.read()
        c = c.replace("'../../../engine/PhysicsController'", "'../../../../../../engine/PhysicsController'")
        with open(fp_obj, 'w', encoding='utf-8') as f:
            f.write(c)

    fp_tl = os.path.join(m_dir, 'visualizations', 'iss', 'ISSTimeline.ts')
    if os.path.exists(fp_tl):
        with open(fp_tl, 'r', encoding='utf-8') as f:
            c = f.read()
        c = c.replace("'../../../engine/TimelineEngine'", "'../../../../../../engine/TimelineEngine'")
        with open(fp_tl, 'w', encoding='utf-8') as f:
            f.write(c)

print("Group mission paths fixed.")
