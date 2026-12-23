import{j as o,r as m}from"./iframe-CI-6tmy7.js";import{i as x}from"./input-size-control-k5jier6V.js";/* empty css                      */import{B as u}from"./button-F6TlbGBe.js";import{D as v,M as y,a as b}from"./markdown-editor-BhUMlhtP.js";import"./preload-helper-PPVm8Dsz.js";import"./input-sizes-qP4DkxkQ.js";/* empty css                    */import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-rDh10kAs.js";import"./useRender-DmLkHsaM.js";import"./useRenderElement-D4bmD4Hq.js";import"./Indicator-BRWZHiiH.js";import"./cn-a2cGjBH1.js";import"./Button-CnYsQWay.js";import"./useButton-Ryu_4Gie.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BTNoHK_Z.js";import"./createLucideIcon-BfWibGJW.js";import"./index-BJU_9uQz.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./index-D2KA_9gY.js";import"./encodeBlobUrl-FLx_wV7M.js";import"./markdown-segments-D9l5rwQB.js";import"./markdown-table-DQ1av_-R.js";import"./table-cell-sizing-quHNRlmD.js";import"./constants-_pE4wszD.js";import"./useTranslation-DPA1bqGU.js";import"./chevrons-right-7FTJYIXB.js";import"./chevron-left-DfY_4Hwv.js";import"./chevron-right-D0CJP4du.js";import"./index-DQ9S9H_T.js";import"./index-2ma4wKeH.js";import"./index-Cb6fv1x4.js";import"./EditableMarkdownTable-CGQA9w9D.js";import"./x-CqWn0zpi.js";import"./trash-2-lZw3VzkM.js";import"./plus-BDBtHtgP.js";import"./file-text-Bq5aV61t.js";import"./bold-AnS6L9GL.js";import"./undo-CYGCL4if.js";import"./list-WmtSpUtI.js";import"./table-a1bnbHj8.js";const{expect:r,fn:f,userEvent:h,waitFor:w,within:k}=__STORYBOOK_MODULE_TEST__;function E(e){const[a,t]=m.useState(e.value??""),[c,g]=m.useState(null);return m.useEffect(()=>t(e.value??""),[e.value]),o.jsxs("section",{"aria-label":"Markdown editor example",className:"pf-story-markdown-editor-editor-layout",children:[o.jsx(b,{...e,value:a,onChange:p=>{t(p),e.onChange?.(p)},onEditorReady:g}),o.jsxs("div",{className:"pf-story-actions",children:[o.jsx(u,{variant:"outline",disabled:!c||e.disabled,onClick:()=>c?.commands.insertContent(" Added from the host."),children:"Insert host text"}),o.jsx(u,{variant:"outline",onClick:()=>t(e.value??""),children:"Reset markdown"})]}),o.jsxs("label",{className:"pf-story-markdown-editor-editor-feedback",children:["Current markdown",o.jsx("textarea",{"aria-label":"Current markdown",value:a,readOnly:!0,rows:5,className:"pf-story-markdown-editor-source-value"})]})]})}const ve={title:"Components/Markdown/Markdown Editor",id:"components-inputs-selection-markdown-editor",component:b,subcomponents:{MarkdownTableNodeView:y,DocumentMentionView:v},tags:["autodocs"],args:{controlSize:"medium",value:`## Product notes

Keep **texture** balanced.

- Review the formulation
- Record the outcome`,disabled:!1,placeholder:"Write a note…",maxHeight:"320px",showToolbarOnFocus:!1,onChange:f()},argTypes:{controlSize:x,value:{control:"text"},placeholder:{control:"text"},disabled:{control:"boolean"},showToolbarOnFocus:{control:"boolean"},minHeight:{control:"text"},maxHeight:{control:"text"},className:{control:"text"},toolbarEnd:{control:!1},onChange:{control:!1},onEditorReady:{control:!1},onFilesDropped:{control:!1}},parameters:{docs:{description:{component:"The real Tiptap MarkdownEditor. value/onChange exchange markdown; external value changes update content without re-emitting a user edit. disabled controls editor editability. controlSize sets the toolbar button size and the empty writing area’s minimum height and radius, from xsmall through large. minHeight/maxHeight bound its scroll region; placeholder, className and toolbarEnd customize the existing composition. showToolbarOnFocus hides toolbar/border until focus or edits. onEditorReady receives Editor then null on cleanup; onFilesDropped reports the document position and deliberately leaves validation/upload to the host. The fixture's Insert host text uses that actual editor API; Reset restores the supplied value. It stores only local state. Rendering, markdown output, tables and document mention nodes remain the existing implementation. Document preview/upload/network workflows are not completed by this story. Toolbar buttons currently retain their production behavior when disabled; the host should not assume that flag is a full read-only toolbar contract."}}},render:e=>o.jsx(E,{...e})},n={},s={args:{value:"",showToolbarOnFocus:!0}},i={args:{disabled:!0}},l={args:{value:`| Ingredient | Amount |
| --- | --- |
| Oats | 25 g |
| Water | 250 ml |`}},d={play:async({canvasElement:e,args:a})=>{const t=k(e);await w(()=>r(t.getByRole("button",{name:"Insert host text"})).toBeEnabled()),await h.click(t.getByRole("button",{name:"Insert host text"})),await w(()=>r(t.getByRole("textbox",{name:"Current markdown"}).value).toContain("Added from the host.")),await r(a.onChange).toHaveBeenCalledWith(r.stringContaining("Added from the host.")),await h.click(t.getByRole("button",{name:"Reset markdown"})),await r(t.getByRole("textbox",{name:"Current markdown"})).toHaveValue(a.value)}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:"{}",...n.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    value: "",
    showToolbarOnFocus: true
  }
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    disabled: true
  }
}`,...i.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    value: "| Ingredient | Amount |\\n| --- | --- |\\n| Oats | 25 g |\\n| Water | 250 ml |"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await waitFor(() => expect(canvas.getByRole("button", {
      name: "Insert host text"
    })).toBeEnabled());
    await userEvent.click(canvas.getByRole("button", {
      name: "Insert host text"
    }));
    await waitFor(() => expect((canvas.getByRole("textbox", {
      name: "Current markdown"
    }) as HTMLTextAreaElement).value).toContain("Added from the host."));
    await expect(args.onChange).toHaveBeenCalledWith(expect.stringContaining("Added from the host."));
    await userEvent.click(canvas.getByRole("button", {
      name: "Reset markdown"
    }));
    await expect(canvas.getByRole("textbox", {
      name: "Current markdown"
    })).toHaveValue(args.value);
  }
}`,...d.parameters?.docs?.source}}};const ye=["Playground","FocusToolbar","Disabled","MarkdownTable","EditorApi"];export{i as Disabled,d as EditorApi,s as FocusToolbar,l as MarkdownTable,n as Playground,ye as __namedExportsOrder,ve as default};
