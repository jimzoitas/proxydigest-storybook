import{r as A,j as m}from"./iframe-Dl1lDpzy.js";import{G as h}from"./GeneratedIdeaDisplay-DBjEp8i4.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BSELBa7P.js";import"./Indicator-B4a0lBmn.js";import"./loader-circle-Nde9cJwr.js";import"./types-BtVgDmVp.js";import"./IdeaDetailView-FMPZJ_75.js";import"./tabs-BOvK65xF.js";import"./dropdown-menu-lQucYkwu.js";import"./menu-dmM5Em3E.js";import"./Separator-DTHddR52.js";import"./stringifyLocale-BMPUsiav.js";import"./input-C8Jgleae.js";import"./chevron-right-BoGOSJYF.js";import"./circle-CDbQ0yTh.js";import"./ai-markdown-C41xE5s8.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./table-cell-sizing-PKDJvZ6c.js";import"./source-basic-GVCg6Q_T.js";import"./source-Cl3mr7OA.js";import"./hover-card-BEzW9itM.js";import"./code-block-CTBA41jR.js";import"./index-8G61PpGJ.js";import"./index-D-ztsl9H.js";import"./index-pe3URfFF.js";import"./index-BWO_oPGi.js";import"./collapsible-xn5OXJtJ.js";import"./useCollapsiblePanel-B_jgOLxt.js";import"./aiAssistant.selectors-Th96TdA2.js";import"./toast-DH869nU8.js";import"./trackPosthogEvent-D6UqhNws.js";import"./Text-ClOD3Eta.js";import"./SecondaryNavigation-CvXnT3en.js";import"./ExpandableTextTrigger-ANwSUy8r.js";import"./ellipsis-B4lQx-Pn.js";import"./plus-DHbYhL9E.js";import"./panel-left-close-niwSu3x-.js";import"./search-field-ezvuKQT2.js";import"./index.module-CdUWkv7M.js";import"./checkbox-DoW35lTr.js";import"./minus-D8gY9Q7x.js";import"./dialog-Bc3pQdT_.js";import"./overlay-dialog-BFwsuOBu.js";import"./use-mobile-9rIIVi9O.js";import"./separator-B86NkOt7.js";import"./sheet-BXvHeCVK.js";import"./skeleton-Bv6B6lMS.js";import"./panel-left-DqiUJ_lt.js";import"./resizable-B_NVzpQl.js";import"./grip-vertical-Cp8YKylH.js";import"./panel-left-open-DfTiNGUd.js";import"./link-ufvDFM6r.js";import"./GradientButton-RD35Tkr3.js";import"./input-field-FjwkJQ4x.js";import"./number-field-CEJ0GWgI.js";import"./GradientIcon-B3RLh_4a.js";import"./InfoAlert-C9tBLrEv.js";import"./circle-x-BclgWsgb.js";import"./circle-check-big-DFUocRZ7.js";import"./triangle-alert-B1vR27k9.js";import"./info-rupBc8VD.js";import"./EmptyState-CGwjAhXl.js";import"./StatusIndicator-D2P0pzAK.js";import"./proxy-ai-CndoLBw0.js";import"./QuickActionCard-Cw3XxoFK.js";import"./badge-C_gh9Fxq.js";import"./AIComposer-DOSqBxNu.js";import"./message-square-B11qfzk-.js";import"./layers-BthGqzMB.js";import"./prompt-input-DT6yLGch.js";import"./textarea-rhsJmV8-.js";import"./file-upload-DXL6MHYm.js";import"./composed-typography-BakEe9F7.js";import"./arrow-up-right-D7ECQk3z.js";import"./sparkles-CxIusHsX.js";import"./square-CyUSMXHH.js";import"./arrow-up-Bt_x70qJ.js";import"./book-open-BhWX7se3.js";import"./book-DPlGsCzF.js";import"./sticky-note-sjoh_fPd.js";import"./download-CaJoDciK.js";import"./trash-CBirGJUG.js";import"./save--67Ye6QK.js";const{expect:l,fn:k,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,u={id:"idea-local-1",title:"Oat protein breakfast drink",content:{summary:"A smooth oat drink with plant protein.",consumer_insight:"Busy mornings call for convenient breakfasts.",product_concept:"Single-serve oat beverage with cocoa and pea protein."}};function x({state:e,showClose:t,onAction:o,populatedOverview:g=!1}){const[b,f]=A.useState("No action"),n=w=>{f(w),o(w)};return m.jsxs("div",{className:"pf-story-ai-assistant-generated-idea-frame",children:[m.jsx("output",{"aria-label":"Idea action",children:b}),m.jsx(h,{idea:e==="empty"?null:g?{...u,content:{...u.content,brief_deconstruction:`## Product brief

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
