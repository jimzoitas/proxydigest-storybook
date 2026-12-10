import{j as e,r as m}from"./iframe-DWzZ4I_g.js";import{A as v,a as B,b as C}from"./ai-composer-DFyFXeaU.js";import{P as R,a as E,b as k}from"./prompt-input-Be4F5VvU.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-C0-mxTsa.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C7GzWyVC.js";import"./indicator-CKvTuKEn.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-6AegdEvg.js";import"./useButton-C6I8kZEB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CoQc9rfd.js";import"./useRenderElement-CHssZ2En.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CYt_H1YW.js";import"./createLucideIcon-p_oPl-K8.js";import"./square-DnngHI2V.js";import"./arrow-up-BoD9jj63.js";import"./select-BBKCvEHe.js";/* empty css                    */import"./chevron-down-iCLuHJyK.js";import"./floating-BNEmHnI0.js";import"./check-D6sWfQZG.js";import"./icon-CHyDNoYv.js";import"./SelectSeparator-CRM9ghiR.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CCHWZZt0.js";import"./reason-parts-CXrP1_x9.js";import"./FloatingRootStore-DurlPAH5.js";import"./useOpenChangeComplete-Ccz5k5lT.js";import"./index-B8l6i4nw.js";import"./index-BbXN1S5i.js";import"./useAnimationFrame-C_uysv3Z.js";import"./useOnMount-CSpail8G.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D5ukkYcX.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-dOdDJJNW.js";import"./with-selector-CCLe-CIc.js";import"./useTimeout-Dr-4oG-R.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Br2JpFie.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BXWDzwHI.js";import"./useValueAsRef-DCYdItJS.js";import"./useLabelableId-BucX6hOm.js";import"./useBaseUiId-RPHXpUwV.js";import"./getPseudoElementBounds-BtvoaH-Y.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CIb7zEIN.js";import"./useOpenInteractionType-HHkTeU8D.js";import"./useTypeahead-BYsUCIbO.js";import"./inertValue-Cf0V5q71.js";import"./CompositeList-CjD4kZ-A.js";import"./useCompositeListItem-OexessIL.js";import"./usePositioner-BthHHN11.js";import"./DirectionContext-BWvz-n7d.js";import"./useAnchoredPopupScrollLock-DHR-MS6M.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-MfiueBjo.js";import"./composite-DrRmP47D.js";import"./CSPContext-DkQLD84l.js";import"./sparkles-YgywYaSL.js";import"./text-Dz0A9rvJ.js";import"./useRender-pG1sNiad.js";import"./paperclip-CuG1o5gc.js";import"./plus-x5YJz8Pw.js";import"./book-open-J412nBu6.js";import"./book-Cdind69d.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DOTH0slZ.js";import"./TooltipProvider-BWu2iA2F.js";import"./store-Ca-V9kQ6.js";import"./safePolygon-BU6UkT5k.js";import"./useFocus-BM5hH9cF.js";import"./usePopupHandleStore-D6_Egb_U.js";import"./FloatingPortalLite-DrDnFiPR.js";import"./textarea-B8i7x1GT.js";import"./menu-parts-CAGtTcYr.js";import"./chevron-right-D7g-P4TB.js";import"./circle-13SzN_xB.js";import"./MenuSubmenuTrigger-Q4JbxpEf.js";import"./useTriggerSwitchTransition-d0IH0ie_.js";import"./getHighlightReason-D29VLgK1.js";import"./Separator-BGDFVmiY.js";import"./input-rFAgXH1N.js";import"./Input-ikjSqUK3.js";import"./MenuList-CVMMRLpz.js";import"./CompositeItem-BUjlLK5B.js";import"./useCompositeItem-BPqS30dP.js";import"./useTriggerFocusGuards-CejmMIGA.js";import"./filter-CDJNfX10.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-rIVbuu_i.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
