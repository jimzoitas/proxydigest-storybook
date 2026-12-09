import{j as r,r as f}from"./iframe-B7ew1KqZ.js";/* empty css                      */import{B as E}from"./button-DNAJtD7-.js";import{C as T}from"./ChatUploadConflictDialog-CgcGcSnm.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-Dn8icuH5.js";import"./useRender-BahDfjZA.js";import"./useRenderElement-D2uyA3TO.js";import"./Indicator-DLRbylsS.js";import"./cn-a2cGjBH1.js";import"./Button-D7DQeYuA.js";import"./useButton-pCuP0jwg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DJwqI4J5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BWG3lhAo.js";import"./createLucideIcon-Ba4d2DuS.js";import"./dialog-CmfIaRi1.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CNn3uGGQ.js";import"./overlay-events-DDuv0ecU.js";import"./as-child-button-B7vEOBK8.js";import"./AlertDialogTrigger-CjLtUqlQ.js";import"./DialogTrigger-BMx28abR.js";import"./useOpenInteractionType-CvcVO_jK.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CfWdj98v.js";import"./useOnMount-DaL8K-Z9.js";import"./useAnimationFrame-BEuQZfdZ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DpYD4_ve.js";import"./index-CC7gbseE.js";import"./index-BzsjNb5y.js";import"./reason-parts-CIvHH7Kc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cn1KG03w.js";import"./with-selector-C3QkLdGR.js";import"./useValueAsRef-BQwSWYzE.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Cs2LH6li.js";import"./useOpenChangeComplete-KpC2y6E3.js";import"./useTransitionStatus-D0ou-Zz-.js";import"./useValueChanged-D1_4qTeX.js";import"./store-CSM1eWxG.js";import"./useBaseUiId-iw4CRLs5.js";import"./composite-DrRmP47D.js";import"./inertValue-D66w4CZ3.js";import"./usePopupHandleStore-BiU2DMko.js";import"./DialogRoot-BfjMFUsf.js";import"./x-DEYPxoLz.js";import"./useTranslation-BH-o3AoQ.js";const{expect:a,userEvent:n,waitFor:k,within:t}=__STORYBOOK_MODULE_TEST__;function x({fileName:e,keepBothDelay:o,initialOpen:w=!1}){const[b,i]=f.useState(w),[v,s]=f.useState("No choice yet"),h=f.useRef(0),B={attachmentKind:"uploaded_file",id:"local-conflict",fileName:e,fileExtension:"pdf",status:"name_conflict",existingDocumentId:41,sizeBytes:2048,mimeType:"application/pdf"};return r.jsxs("div",{className:"pf-story-grid",children:[r.jsx(E,{onClick:()=>{h.current++,i(!0),s("No choice yet")},children:"Resolve duplicate attachment"}),r.jsx("output",{"aria-label":"Conflict outcome",children:v}),r.jsx(T,{attachment:b?B:null,onUseExisting:()=>{s("Use existing requested locally"),i(!1)},onRemove:()=>{s("Remove requested locally"),i(!1)},onClose:()=>{s("Dismissed; conflict remains unresolved"),i(!1)},onKeepBoth:async()=>{const R=h.current;await new Promise(C=>{setTimeout(C,o)}),R===h.current&&(s("Keep both requested locally"),i(!1))}})]})}const Ue={title:"Patterns/ProxyAI/Attachment Conflict",id:"patterns-ai-attachment-conflict",component:x,tags:["autodocs"],args:{fileName:"Product brief.pdf",keepBothDelay:300},argTypes:{fileName:{control:"text"},keepBothDelay:{control:{type:"range",min:0,max:2e3,step:100}}},parameters:{docs:{story:{inline:!1,height:420},description:{component:"Actual ChatUploadConflictDialog API: attachment (UploadedFileAttachment with name_conflict, or null), onUseExisting, async onKeepBoth, onRemove, onClose. The supplied attachment opens the real dialog. Keep both disables all choices and prevents closing while its promise is pending. Dismissal leaves the conflict unresolved; remove and use-existing are distinct choices. This local fixture records callbacks and simulates a delayed resolved promise, not an upload. Real filename allocation, document validation, transport, failures and resulting attachment mutation remain host responsibilities. onKeepBoth must handle its own failures: the component currently resets pending in finally but does not catch a rejected promise, so this page does not fabricate an error UI."}}},render:e=>r.jsx(x,{...e})};async function g(e){return await n.click(t(e).getByRole("button",{name:"Resolve duplicate attachment"})),t(await t(document.body).findByRole("dialog"))}const c={args:{initialOpen:!0},parameters:{docs:{story:{inline:!1,height:420},description:{story:"The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."}}},play:async()=>{await a(await t(document.body).findByRole("dialog")).toBeVisible()}},l={play:async({canvasElement:e})=>{const o=await g(e);await n.click(o.getByRole("button",{name:/use existing/i})),await a(t(e).getByLabelText("Conflict outcome")).toHaveTextContent("Use existing requested locally")}},p={args:{keepBothDelay:500},play:async({canvasElement:e})=>{const o=await g(e);await n.click(o.getByRole("button",{name:/keep both/i})),await a(o.getByRole("button",{name:/use existing/i})).toBeDisabled(),await n.keyboard("{Escape}"),await a(t(document.body).getByRole("dialog")).toBeVisible(),await k(()=>a(t(e).getByLabelText("Conflict outcome")).toHaveTextContent("Keep both requested locally"))}},m={play:async({canvasElement:e})=>{const o=await g(e);await n.click(o.getByRole("button",{name:/remove/i})),await a(t(e).getByLabelText("Conflict outcome")).toHaveTextContent("Remove requested locally")}},d={play:async({canvasElement:e})=>{await g(e),await n.keyboard("{Escape}"),await a(t(e).getByLabelText("Conflict outcome")).toHaveTextContent("conflict remains unresolved")}},u={args:{fileName:"Quarterly ingredient specification with detailed product preparation notes.pdf"}},y={args:{initialOpen:!0}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  },
  parameters: {
    docs: {
      story: {
        inline: false,
        height: 420
      },
      description: {
        story: "The actual surface is open on initial render; no playback is required to see the component. Use the separate interaction examples to exercise opening and dismissal."
      }
    }
  },
  play: async () => {
    await expect(await within(document.body).findByRole("dialog")).toBeVisible();
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const dialog = await open(canvasElement);
    await userEvent.click(dialog.getByRole("button", {
      name: /use existing/i
    }));
    await expect(within(canvasElement).getByLabelText("Conflict outcome")).toHaveTextContent("Use existing requested locally");
  }
}`,...l.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    keepBothDelay: 500
  },
  play: async ({
    canvasElement
  }) => {
    const dialog = await open(canvasElement);
    await userEvent.click(dialog.getByRole("button", {
      name: /keep both/i
    }));
    await expect(dialog.getByRole("button", {
      name: /use existing/i
    })).toBeDisabled();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).getByRole("dialog")).toBeVisible();
    await waitFor(() => expect(within(canvasElement).getByLabelText("Conflict outcome")).toHaveTextContent("Keep both requested locally"));
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const dialog = await open(canvasElement);
    await userEvent.click(dialog.getByRole("button", {
      name: /remove/i
    }));
    await expect(within(canvasElement).getByLabelText("Conflict outcome")).toHaveTextContent("Remove requested locally");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    await open(canvasElement);
    await userEvent.keyboard("{Escape}");
    await expect(within(canvasElement).getByLabelText("Conflict outcome")).toHaveTextContent("conflict remains unresolved");
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    fileName: "Quarterly ingredient specification with detailed product preparation notes.pdf"
  }
}`,...u.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    initialOpen: true
  }
}`,...y.parameters?.docs?.source}}};const qe=["Playground","ChooseAction","KeepBothPending","Remove","DismissWithoutResolving","LongFileName","AnatomyOpen"];export{y as AnatomyOpen,l as ChooseAction,d as DismissWithoutResolving,p as KeepBothPending,u as LongFileName,c as Playground,m as Remove,qe as __namedExportsOrder,Ue as default};
