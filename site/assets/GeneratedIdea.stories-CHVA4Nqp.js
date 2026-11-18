import{r as A,j as m}from"./iframe-BPqeFqF_.js";import{G as h}from"./GeneratedIdeaDisplay-3fc4Lh-f.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CY8j4oTw.js";import"./Indicator-D-WhyHdK.js";import"./loader-circle-Di0UvZN9.js";import"./types-BtVgDmVp.js";import"./IdeaDetailView-C0_rVH4T.js";import"./tabs-DLNnBJ8Y.js";import"./dropdown-menu-dGPn6CNe.js";import"./menu-BoQpY8ab.js";import"./Separator-C-DTjUAn.js";import"./stringifyLocale-BMPUsiav.js";import"./input-jo3goDR4.js";import"./chevron-right-Cjk-HvYK.js";import"./circle-eENTCEVT.js";import"./ai-markdown-I0aDRaqW.js";/* empty css                 */import"./marked.esm-B5D8JARp.js";import"./table-cell-sizing-8GIsY5S7.js";import"./source-basic-B8wUm2ga.js";import"./source-DRffTr1f.js";import"./hover-card-CyAi-9AY.js";import"./code-block-DOTtZ7ca.js";import"./index-8G61PpGJ.js";import"./index-D-ztsl9H.js";import"./index-BpNx_jOG.js";import"./index-Cz7Nj1NY.js";import"./collapsible-Clx_FpOz.js";import"./useCollapsiblePanel-By72snYP.js";import"./aiAssistant.selectors-D08BcPCy.js";import"./toast-BR-T-5E_.js";import"./trackPosthogEvent-C_oLLfZ-.js";import"./Text-CJ4xWETn.js";import"./SecondaryNavigation-CPEwRgBb.js";import"./ExpandableTextTrigger-_IhaZ5im.js";import"./ellipsis-Be2sojDE.js";import"./plus-CjOgBVVM.js";import"./panel-left-close-B-09OZdU.js";import"./search-field-DpJ5Lg1i.js";import"./index.module-LPyEgvGY.js";import"./checkbox-N6zN72Sw.js";import"./minus-LBppxXmt.js";import"./dialog-C3j1F8hO.js";import"./overlay-dialog-9d4oFPMz.js";import"./use-mobile-DD1_lPiH.js";import"./separator-DG9-XOmg.js";import"./sheet-DvHAUoAm.js";import"./skeleton-Bqtcu_hj.js";import"./panel-left-D9DkfazW.js";import"./resizable-Bgg8Q7qz.js";import"./grip-vertical-CrMeTnda.js";import"./panel-left-open-DSNVySc5.js";import"./link-BLfpTZLU.js";import"./GradientButton-CtPQ2DPS.js";import"./input-field-C7uOhGwj.js";import"./number-field-D4gITXge.js";import"./GradientIcon-CZ5awOon.js";import"./InfoAlert-DGQESaKQ.js";import"./circle-x-CuM_ybQ2.js";import"./circle-check-big-DV37blWA.js";import"./triangle-alert-CsRHjKus.js";import"./info-VrIrpNHN.js";import"./EmptyState-B018CoMR.js";import"./StatusIndicator-DYYjfeCH.js";import"./proxy-ai-PzNQRESV.js";import"./QuickActionCard-3QKGHVEg.js";import"./badge-h-1BWkpz.js";import"./AIComposer-BXaSjtTk.js";import"./message-square-DOyUlF_a.js";import"./layers-C51lkqp0.js";import"./prompt-input-DiV4rhsc.js";import"./textarea-BRyeuo5x.js";import"./file-upload-D3fImp5M.js";import"./composed-typography-BVYc5ruV.js";import"./arrow-up-right-_2AcwrF7.js";import"./sparkles-J3u52tlJ.js";import"./square-f2L8dpJ6.js";import"./arrow-up-CKEF8_eA.js";import"./book-open-Bd0jE3vd.js";import"./book-BvsMoj6Y.js";import"./sticky-note-DeM6fyjh.js";import"./download-BTLEDyim.js";import"./trash-DBAlVu5u.js";import"./save-Bt5Mx7eM.js";const{expect:l,fn:k,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,u={id:"idea-local-1",title:"Oat protein breakfast drink",content:{summary:"A smooth oat drink with plant protein.",consumer_insight:"Busy mornings call for convenient breakfasts.",product_concept:"Single-serve oat beverage with cocoa and pea protein."}};function x({state:e,showClose:t,onAction:o,populatedOverview:g=!1}){const[b,f]=A.useState("No action"),n=w=>{f(w),o(w)};return m.jsxs("div",{className:"pf-story-ai-assistant-generated-idea-frame",children:[m.jsx("output",{"aria-label":"Idea action",children:b}),m.jsx(h,{idea:e==="empty"?null:g?{...u,content:{...u.content,brief_deconstruction:`## Product brief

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
