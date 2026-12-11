import{j as e,r as m}from"./iframe-C26-25S-.js";import{A as v,a as B,b as C}from"./ai-composer-BYLJQpEa.js";import{P as R,a as E,b as k}from"./prompt-input-AZMRYP3T.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DVbz-X7Y.js";import"./preload-helper-PPVm8Dsz.js";import"./button-B80pmviF.js";import"./indicator-CA8N6hzb.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-wRmx7Bnl.js";import"./useButton-DODLIvun.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CKDWqpnr.js";import"./useRenderElement-Bm0Spjix.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CDQkQLRR.js";import"./createLucideIcon-BtPp-p-H.js";import"./square-RlO1GJO8.js";import"./arrow-up-CqTBIi8g.js";import"./select-BMcUXq9X.js";/* empty css                    */import"./chevron-down-D2F6toss.js";import"./floating-BNEmHnI0.js";import"./check-Bjmqgy_P.js";import"./icon-CxUq5jTE.js";import"./SelectSeparator-8N25Xudn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-B-Bz3xXk.js";import"./reason-parts-BLBVi0mF.js";import"./FloatingRootStore-DGbcl4R9.js";import"./useOpenChangeComplete-Cdk28yVx.js";import"./index-ChId7KgD.js";import"./index-CV_IvwH7.js";import"./useAnimationFrame-DpF_DIsc.js";import"./useOnMount-m9N4V7MD.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-lNGq8udD.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3foNAjU.js";import"./with-selector-D4jrwbVf.js";import"./useTimeout-Bf5Ku9b_.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DsJN3Gdf.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BgXTghtV.js";import"./useValueAsRef-CQ53fQKp.js";import"./useSetFieldFocused-BVA61CSA.js";import"./useBaseUiId-BhyGBUEF.js";import"./getPseudoElementBounds-KIm-20aL.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-fO7LCXOJ.js";import"./useOpenInteractionType-DOGAOsvS.js";import"./useTypeahead-B0WG3AbR.js";import"./inertValue-CIqXI5IG.js";import"./CompositeList-DeaNdmeR.js";import"./useCompositeListItem-DmbmC4l_.js";import"./usePositioner-uy14dF2G.js";import"./DirectionContext-DF00JtNq.js";import"./useAnchoredPopupScrollLock-B5q0irJ2.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Depe-loo.js";import"./composite-DrRmP47D.js";import"./CSPContext-DnMtkGyM.js";import"./sparkles-BZnaeAC8.js";import"./text-CXOkSX3Z.js";import"./useRender-DhpR4-Xb.js";import"./paperclip-BOLApONK.js";import"./plus--b_jswwa.js";import"./book-open-CFNuKXcC.js";import"./book-CYnVtIx2.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-BX9LAZ9b.js";import"./TooltipProvider-BmFvoOQt.js";import"./store-CxpBFY_L.js";import"./safePolygon-DKKTdDw6.js";import"./useFocus-CCW9dUTH.js";import"./usePopupHandleStore-BRBRNZC0.js";import"./FloatingPortalLite-QZEqohYk.js";import"./textarea-B9oFLCbe.js";import"./menu-parts-BMKxKdkO.js";import"./chevron-right-DG2S1jdU.js";import"./circle-BZsBstJo.js";import"./MenuSubmenuTrigger-wAECMp9W.js";import"./useTriggerSwitchTransition-DM0XpBK7.js";import"./getHighlightReason-yRRPlSjK.js";import"./Separator-B4oikKYt.js";import"./input-C4qrP4vV.js";import"./Input-BljdYUtO.js";import"./MenuList-x3b7AoT6.js";import"./CompositeItem-DDDbSXwt.js";import"./useCompositeItem-Bm2KbwxU.js";import"./useTriggerFocusGuards-DfUAJznC.js";import"./filter-CwHE4DMk.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-xq6VnN_8.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};
