import{r as A,j as m}from"./iframe-CNrmOxUU.js";import{G as h}from"./GeneratedIdeaDisplay-Des7kP6m.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DCLvV-6D.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";import"./types-BtVgDmVp.js";import"./IdeaDetailView-DnZpDqac.js";import"./tabs-CoSfMWRI.js";import"./dropdown-menu-BY4BlVki.js";import"./menu-CpdC5Mol.js";import"./Separator-CZGwFj8V.js";import"./stringifyLocale-BMPUsiav.js";import"./input-D0WTQGcE.js";import"./chevron-right-DuVoHRiK.js";import"./circle-Dsy9hFyy.js";import"./ai-markdown-BJyGauDY.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./table-cell-sizing-B7QlU_V8.js";import"./source-basic-DV0FgsQr.js";import"./source-BXsGPOAU.js";import"./hover-card-Bnq_U3OD.js";import"./code-block-gSNb8gEZ.js";import"./index-8G61PpGJ.js";import"./index-D-ztsl9H.js";import"./index-7uQWGp9i.js";import"./index-5Cp2-Mrc.js";import"./collapsible-DLvPSKvr.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./aiAssistant.selectors-CpGzUKS-.js";import"./toast-B4Nv-YyF.js";import"./trackPosthogEvent-HA0W5N2Y.js";import"./Text-Bt0O-SZf.js";import"./SecondaryNavigation-1U0P1WwG.js";import"./ExpandableTextTrigger-IVqlqC8M.js";import"./ellipsis-Cri1xCXB.js";import"./plus-Cnzk0n2E.js";import"./panel-left-close-BctZqs7U.js";import"./search-field-Bjw0_0dO.js";import"./index.module-C6D1NF8y.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./dialog-C48ISP_I.js";import"./overlay-dialog-D9Z2ASxw.js";import"./use-mobile-aXhyYgQ4.js";import"./separator-CY0axqhH.js";import"./sheet-BArGBHME.js";import"./skeleton-15SZqd6J.js";import"./panel-left-2p3cSX3C.js";import"./resizable-C2FjG4-0.js";import"./grip-vertical-D7TV5BqO.js";import"./panel-left-open-CCbxDrmm.js";import"./link-CcKA_GFb.js";import"./GradientButton-Dr4sV-gr.js";import"./input-field-Ct4eZ6XH.js";import"./number-field-BtRmBZca.js";import"./GradientIcon-Bd4RCQNU.js";import"./InfoAlert-DPaujrwQ.js";import"./circle-x-DNh5hHjW.js";import"./circle-check-big-Cd75i8SZ.js";import"./triangle-alert-BsCxWRH8.js";import"./info-Cw9MLkPO.js";import"./EmptyState-CXc83DXZ.js";import"./StatusIndicator-B6I8dl5U.js";import"./proxy-ai-Bne865XO.js";import"./QuickActionCard-CFI3h1VG.js";import"./badge-Dkeo1nUP.js";import"./AIComposer-CJWfXKJT.js";import"./message-square-CGWV-t_5.js";import"./layers-D5Dsx4Z9.js";import"./prompt-input-EH8GeS26.js";import"./textarea-2pjUj096.js";import"./file-upload-Boy8PUO4.js";import"./composed-typography-C4xms17p.js";import"./arrow-up-right-Dph3hrwZ.js";import"./sparkles-Cgr13CWu.js";import"./square-D64j-InR.js";import"./arrow-up-BGNlj2YI.js";import"./book-open-Dw13hY0n.js";import"./book-Dckz-iXF.js";import"./sticky-note-DypPN6D2.js";import"./download-C5VXMika.js";import"./trash-BFfpOzgm.js";import"./save-jGIjogQw.js";const{expect:l,fn:k,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,u={id:"idea-local-1",title:"Oat protein breakfast drink",content:{summary:"A smooth oat drink with plant protein.",consumer_insight:"Busy mornings call for convenient breakfasts.",product_concept:"Single-serve oat beverage with cocoa and pea protein."}};function x({state:e,showClose:t,onAction:o,populatedOverview:g=!1}){const[b,f]=A.useState("No action"),n=w=>{f(w),o(w)};return m.jsxs("div",{className:"pf-story-ai-assistant-generated-idea-frame",children:[m.jsx("output",{"aria-label":"Idea action",children:b}),m.jsx(h,{idea:e==="empty"?null:g?{...u,content:{...u.content,brief_deconstruction:`## Product brief

A smooth, single-serve oat breakfast drink with plant protein. Balance a creamy texture, cocoa flavour and convenient preparation.`}}:u,showClose:t,onClose:()=>n("close"),onDownload:()=>n("download"),onSave:e==="generated"?()=>n("save"):void 0,onDelete:e==="saved"?()=>n("delete"):void 0})]})}const tt={title:"Patterns/ProxyAI/Generated idea output",id:"patterns-ai-generated-idea-output",component:x,subcomponents:{GeneratedIdeaDisplay:h},tags:["autodocs"],args:{state:"generated",showClose:!0,onAction:k()},argTypes:{state:{control:"inline-radio",options:["generated","saved","empty"]},showClose:{control:"boolean"},onAction:{control:!1}},parameters:{layout:"fullscreen",docs:{description:{component:"The production GeneratedIdeaDisplay composes IdeaDetailView and buildIdeaTabs. Use it for a generated idea or a saved Idea payload. The content field controls the actual tabs; Overview and All sections are built by the production adapter. The state control chooses representative data and callback availability rather than inventing a new component variant.\n\n### API and host responsibilities\n`idea` accepts an LLMGeneratedIdea, saved Idea, null or undefined. `onClose` is required; `showClose` defaults true. Optional onSave and onDelete determine action presence. onDownload is optional but the download button currently remains visible; provide the callback whenever download is offered. Callbacks carry no payload: the host closes, exports, saves or deletes the current idea. This example only reports callbacks and never persists data.\n\n### Anatomy, states and accessibility\nThe header contains title, pre-actions (save/delete), download and optional close; the body contains the real section tabs and Markdown content. Keep tab keyboard handling, focus and names from the shared controls. Null content uses the actual empty composition. The generated and saved variants deliberately keep their different available actions."}}}},r={args:{populatedOverview:!0},play:async({canvasElement:e})=>{await l(await y(e).findByText("Product brief")).toBeVisible()}},i={play:async({canvasElement:e,args:t})=>{const o=y(e);await v.click(o.getByRole("button",{name:"Save"})),await l(t.onAction).toHaveBeenCalledWith("save"),await v.click(o.getByRole("button",{name:/Download/})),await l(t.onAction).toHaveBeenCalledWith("download")}},s={args:{state:"saved"},play:async({canvasElement:e,args:t})=>{await v.click(y(e).getByRole("button",{name:"Delete"})),await l(t.onAction).toHaveBeenCalledWith("delete")}},p={args:{state:"empty"}},c={args:{showClose:!1}},d={parameters:{docs:{description:{story:"Actual IdeaDetailView header actions, content-derived tablist and selected Markdown panel. No second rendering implementation is maintained."}}}},a={args:{populatedOverview:!0}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    populatedOverview: true
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Product brief")).toBeVisible();
  }
}`,...r.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Save"
    }));
    await expect(args.onAction).toHaveBeenCalledWith("save");
    await userEvent.click(canvas.getByRole("button", {
      name: /Download/
    }));
    await expect(args.onAction).toHaveBeenCalledWith("download");
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    state: "saved"
  },
  play: async ({
    canvasElement,
    args
  }) => {
    await userEvent.click(within(canvasElement).getByRole("button", {
      name: "Delete"
    }));
    await expect(args.onAction).toHaveBeenCalledWith("delete");
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    state: "empty"
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    showClose: false
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Actual IdeaDetailView header actions, content-derived tablist and selected Markdown panel. No second rendering implementation is maintained."
      }
    }
  }
}`,...d.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    populatedOverview: true
  }
}`,...a.parameters?.docs?.source},description:{story:"Populated source section for the real default Overview tab.",...a.parameters?.docs?.description}}};const at=["Playground","SaveAndDownload","Saved","Empty","NoClose","Anatomy","AnatomyPopulated"];export{d as Anatomy,a as AnatomyPopulated,p as Empty,c as NoClose,r as Playground,i as SaveAndDownload,s as Saved,at as __namedExportsOrder,tt as default};
