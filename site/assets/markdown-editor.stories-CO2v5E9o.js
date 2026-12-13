import{j as o,r as m}from"./iframe-BqyRI7XT.js";import{i as x}from"./input-size-control-k5jier6V.js";/* empty css                      */import{B as u}from"./button-CC0jJBbN.js";import{D as v,M as y,a as b}from"./markdown-editor-BbRp8BJa.js";import"./preload-helper-PPVm8Dsz.js";import"./input-sizes-qP4DkxkQ.js";/* empty css                    */import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-CD7ShFmX.js";import"./useRender-OJu6zkAC.js";import"./useRenderElement-DmpkSUlN.js";import"./Indicator-cRukDZSC.js";import"./cn-a2cGjBH1.js";import"./Button-C9BdQYkF.js";import"./useButton-4qVxQ8QD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CNWMITqV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CYY7wkSw.js";import"./createLucideIcon-BV7tV6Oc.js";import"./index-Nmx0olMJ.js";import"./index-l0XG_wcT.js";import"./index-hfHH_zDb.js";import"./index-CjUqMSzB.js";import"./with-selector-Dm_YqNEm.js";import"./index-Br9-a64u.js";import"./encodeBlobUrl-FLx_wV7M.js";import"./markdown-segments-DpP62GjY.js";import"./markdown-table-DfOpkE6K.js";import"./table-cell-sizing-quHNRlmD.js";import"./constants-_pE4wszD.js";import"./useTranslation-DGrvENSO.js";import"./chevrons-right-CYgFigtk.js";import"./chevron-left-mXtJgJNo.js";import"./chevron-right-Ckmb9D6l.js";import"./index-hTjf6xId.js";import"./index-2ma4wKeH.js";import"./index-CHZPiZZI.js";import"./EditableMarkdownTable-B12B0E2W.js";import"./x-DCPh30wA.js";import"./trash-2-u8-fA_Fz.js";import"./plus-pO6GMc5x.js";import"./file-text-Cg4Ke_mU.js";import"./bold-Cx9en5gU.js";import"./undo-BJKgE7xB.js";import"./list-DfHAjwVY.js";import"./table-BOnioS07.js";const{expect:r,fn:f,userEvent:h,waitFor:w,within:k}=__STORYBOOK_MODULE_TEST__;function E(e){const[a,t]=m.useState(e.value??""),[c,g]=m.useState(null);return m.useEffect(()=>t(e.value??""),[e.value]),o.jsxs("section",{"aria-label":"Markdown editor example",className:"pf-story-markdown-editor-editor-layout",children:[o.jsx(b,{...e,value:a,onChange:p=>{t(p),e.onChange?.(p)},onEditorReady:g}),o.jsxs("div",{className:"pf-story-actions",children:[o.jsx(u,{variant:"outline",disabled:!c||e.disabled,onClick:()=>c?.commands.insertContent(" Added from the host."),children:"Insert host text"}),o.jsx(u,{variant:"outline",onClick:()=>t(e.value??""),children:"Reset markdown"})]}),o.jsxs("label",{className:"pf-story-markdown-editor-editor-feedback",children:["Current markdown",o.jsx("textarea",{"aria-label":"Current markdown",value:a,readOnly:!0,rows:5,className:"pf-story-markdown-editor-source-value"})]})]})}const ve={title:"Components/Markdown/Markdown Editor",id:"components-inputs-selection-markdown-editor",component:b,subcomponents:{MarkdownTableNodeView:y,DocumentMentionView:v},tags:["autodocs"],args:{controlSize:"medium",value:`## Product notes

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
