import { Editor, MarkdownView, Plugin } from 'obsidian'

export default class ObsidianPasteAsHtmlPlugin extends Plugin {
        async onload() {
                this.addCommand({
                        id: 'paste-as-html',
                        name: 'paste as html',
                        editorCallback: async (editor: Editor, view: MarkdownView) => {      
                                const items = await navigator.clipboard.read()
                                const textBlob = await items[0].getType('text/html')
                                let text = await new Response(textBlob).text()
                                
                                // Remove <!--StartFragment--> and <!--EndFragment-->
                                text = this.removeFragment(text);
                                
                                editor.replaceSelection(text)
                        },
                })

                this.addCommand({
                        id: 'paste-it-black',
                        name: 'paste it black',
                        editorCallback: async (editor: Editor, view: MarkdownView) => {
                                const items = await navigator.clipboard.read()
                                const textBlob = await items[0].getType('text/html')
                                let text = await new Response(textBlob).text()
                                
                                // Swap black and white colors
                                text = this.swapBlackAndWhite(text);
                                
                                // Remove <!--StartFragment--> and <!--EndFragment-->
                                text = this.removeFragment(text);
                                
                                editor.replaceSelection(text)
                        },
                })
        }

        removeFragment(html: string): string {
                // Remove <!--StartFragment--> and <!--EndFragment-->
                html = html.replace(/<!--StartFragment-->/gi, '');
                html = html.replace(/<!--EndFragment-->/gi, '');
                
                // Add newline after fragment removal
                html = html + '\n';
                
                return html;
        }

        swapBlackAndWhite(html: string): string {
                // Create temporary placeholders to avoid conflicts during replacement
                const tempBlackPlaceholder = "___TEMP_BLACK_PLACEHOLDER___";
                const tempWhitePlaceholder = "___TEMP_WHITE_PLACEHOLDER___";

                // Replace all variations of black with temporary placeholder
                html = html.replace(/#000000/gi, tempBlackPlaceholder);
                html = html.replace(/#000/gi, tempBlackPlaceholder);
                html = html.replace(/\bblack\b/gi, tempBlackPlaceholder);
                html = html.replace(/rgb\(0,\s*0,\s*0\)/gi, tempBlackPlaceholder);
                html = html.replace(/rgba\(0,\s*0,\s*0,\s*[0-9.]+\)/gi, tempBlackPlaceholder);

                // Replace all variations of white with temporary placeholder
                html = html.replace(/#ffffff/gi, tempWhitePlaceholder);
                html = html.replace(/#fff/gi, tempWhitePlaceholder);
                html = html.replace(/\bwhite\b/gi, tempWhitePlaceholder);
                html = html.replace(/rgb\(255,\s*255,\s*255\)/gi, tempWhitePlaceholder);
                html = html.replace(/rgba\(255,\s*255,\s*255,\s*[0-9.]+\)/gi, tempWhitePlaceholder);

                // Replace placeholders with swapped colors
                html = html.replace(new RegExp(tempBlackPlaceholder, 'g'), '#ffffff');
                html = html.replace(new RegExp(tempWhitePlaceholder, 'g'), '#000000');

                return html;
        }
}