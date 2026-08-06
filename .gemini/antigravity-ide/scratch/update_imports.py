import os
import re

PROJECT_ROOT = os.path.abspath('.')
SRC_DIR = os.path.join(PROJECT_ROOT, 'src')

# Mapping of file rel paths before migration to after migration
# (relative to src/)
path_map = {
    'missions/types': 'types/mission',
    'store/gameStore': 'shared/store/gameStore',
    'missions/stellar-voyage': 'groups/group-a/missions/mission-1-stellar-voyage', # default or group specific
}

# Add pages
for root, dirs, files in os.walk(SRC_DIR):
    for f in files:
        if f.endswith(('.ts', '.tsx')):
            rel = os.path.relpath(os.path.join(root, f), SRC_DIR)
            # Remove extension
            rel_no_ext = os.path.splitext(rel)[0]
            if rel_no_ext.endswith('/index'):
                rel_dir = os.path.dirname(rel_no_ext)
            
print("Scanning all TS/TSX files in src...")

all_ts_files = []
for root, dirs, files in os.walk(SRC_DIR):
    for f in files:
        if f.endswith(('.ts', '.tsx')):
            all_ts_files.append(os.path.join(root, f))

# Function to rewrite imports in a file
def fix_file_imports(filepath):
    with open(filepath, 'r', encoding='utf-8') as fp:
        content = fp.read()

    file_dir = os.path.dirname(filepath)

    def replace_import(match):
        prefix = match.group(1)
        imp_path = match.group(2)
        suffix = match.group(3)

        # Skip node_modules / non-relative / non-alias
        if not (imp_path.startswith('.') or imp_path.startswith('@/')):
            return match.group(0)

        # Resolve absolute path relative to src/
        if imp_path.startswith('.'):
            abs_imp = os.path.normpath(os.path.join(file_dir, imp_path))
            rel_to_src = os.path.relpath(abs_imp, SRC_DIR)
        elif imp_path.startswith('@/'):
            rel_to_src = imp_path[2:]

        # Normalizations
        rel_to_src = rel_to_src.replace('\\', '/')

        # Rewriting rules
        new_rel = rel_to_src
        if rel_to_src == 'missions/types' or rel_to_src.startswith('missions/types.'):
            new_rel = 'types/mission'
        elif rel_to_src == 'store/gameStore' or rel_to_src.startswith('store/gameStore.'):
            new_rel = 'shared/store/gameStore'
        elif rel_to_src.startswith('components/'):
            new_rel = 'frontend/' + rel_to_src
        elif rel_to_src.startswith('pages/'):
            new_rel = 'frontend/' + rel_to_src
        elif rel_to_src.startswith('overlay/'):
            new_rel = 'frontend/' + rel_to_src
        elif rel_to_src.startswith('graphics/'):
            new_rel = 'shared/' + rel_to_src
        elif rel_to_src.startswith('course/group-a/missions/stellar-voyage') or rel_to_src.startswith('modules/group-a') or rel_to_src.startswith('missions/stellar-voyage'):
            new_rel = 'groups/group-a/missions/mission-1-stellar-voyage'
        elif rel_to_src.startswith('course/group-b/missions/stellar-voyage') or rel_to_src.startswith('modules/group-b'):
            new_rel = 'groups/group-b/missions/mission-1-stellar-voyage'
        elif rel_to_src.startswith('course/group-c/missions/stellar-voyage') or rel_to_src.startswith('modules/group-c'):
            new_rel = 'groups/group-c/missions/mission-1-stellar-voyage'
        elif rel_to_src.startswith('course/group-a/config'):
            new_rel = 'groups/group-a/config'
        elif rel_to_src.startswith('course/group-b/config'):
            new_rel = 'groups/group-b/config'
        elif rel_to_src.startswith('course/group-c/config'):
            new_rel = 'groups/group-c/config'
        elif rel_to_src.startswith('course/group-a/missions/'):
            new_rel = 'groups/group-a/missions/' + rel_to_src[len('course/group-a/missions/'):]
        elif rel_to_src.startswith('course/group-b/missions/'):
            new_rel = 'groups/group-b/missions/' + rel_to_src[len('course/group-b/missions/'):]
        elif rel_to_src.startswith('course/group-c/missions/'):
            new_rel = 'groups/group-c/missions/' + rel_to_src[len('course/group-c/missions/'):]

        # Calculate new relative path from file_dir to target
        target_abs = os.path.normpath(os.path.join(SRC_DIR, new_rel))
        calc_rel = os.path.relpath(target_abs, file_dir).replace('\\', '/')
        if not calc_rel.startswith('.'):
            calc_rel = './' + calc_rel

        return f'{prefix}{calc_rel}{suffix}'

    # Regex for import/export from
    pattern = re.compile(r'((?:import|export)\s+(?:[\s\S]*?from\s+)?[\'\"])([^\'\"]+)([\'\"])')
    new_content = pattern.sub(replace_import, content)

    if new_content != content:
        with open(filepath, 'w', encoding='utf-8') as fp:
            fp.write(new_content)
        print(f"Updated: {os.path.relpath(filepath, PROJECT_ROOT)}")

for tf in all_ts_files:
    fix_file_imports(tf)

print("Import update complete.")
