// This file is part of Moodle - http://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <http://www.gnu.org/licenses/>.

/**
 * Tiny C4L commands.
 *
 * @module      tiny_c4l/commands
 * @copyright   2022 Marc Català <reskit@gmail.com>
 * @license     http://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

import {get_string as getString} from 'core/str';
import {handleAction} from './ui';
import {
    component,
    c4lButtonName,
    c4lMenuItemName,
    icon,
} from './common';
import {
    isC4LVisible,
    getpreviewCSS
} from './options';

// C4L(cube + 3D circle)
const customC4lIcon = `
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke-linejoin="round">
  <!-- Cube base (thin lines) -->
  <path d="M12 4 0.5 9v10l11.5 5 11.5-5V9L12 4z" fill="none" stroke="currentColor" stroke-width="0.8"></path>
  <path d="M0.5 9l11.5 5 11.5-5" fill="none" stroke="currentColor" stroke-width="0.8"></path>
  <path d="M12 24V14" fill="none" stroke="currentColor" stroke-width="0.8"></path>

  <!-- Cylinder with two ellipses -->
  <ellipse cx="12" cy="5" rx="6" ry="1.5" fill="none" stroke="currentColor" stroke-width="0.8"></ellipse>
  <ellipse cx="12" cy="8" rx="6" ry="1.5" fill="none" stroke="currentColor" stroke-width="0.8"></ellipse>

  <!-- Left vertical line -->
  <line x1="6" y1="5" x2="6" y2="8" stroke="currentColor" stroke-width="0.8"></line>
  <!-- Right vertical line -->
  <line x1="18" y1="5" x2="18" y2="8" stroke="currentColor" stroke-width="0.8"></line>
</svg>

`;


export const getSetup = async() => {
    const [
        c4lButtonNameTitle,
        c4lMenuItemNameTitle,
    ] = await Promise.all([
        getString('button_c4l', component),
        getString('menuitem_c4l', component),
    ]);


    return (editor) => {
        if (isC4LVisible(editor)) {
            // Register custom inline SVG as icon
            editor.ui.registry.addIcon(icon, customC4lIcon);
            //Load stylsheet for custom accordion
            editor.on('init', () => {
                const doc = editor.getDoc();
                if (doc) {
                    const c4lCSS = doc.createElement('link');
                    c4lCSS.rel = 'stylesheet';
                    c4lCSS.type = 'text/css';
                    c4lCSS.href = M.cfg.wwwroot + '/lib/editor/tiny/plugins/c4l/c4l_style.css';
                    doc.head.appendChild(c4lCSS);
                }
            });

            // Toolbar button
            editor.ui.registry.addButton(c4lButtonName, {
                icon,
                tooltip: c4lButtonNameTitle,
                onAction: () => handleAction(editor),
            });

            // Menu item
            editor.ui.registry.addMenuItem(c4lMenuItemName, {
                icon,
                text: c4lMenuItemNameTitle,
                onAction: () => handleAction(editor),
            });

            // Inject CSS
             editor.options.set('content_style', getpreviewCSS(editor));

        }
    };
};
