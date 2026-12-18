import{j as e,r as m}from"./iframe-CiOPTJ9N.js";import{A as v,a as B,b as C}from"./ai-composer-PWdEwWNL.js";import{P as R,a as E,b as k}from"./prompt-input-C1P1i7yN.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DkUVFrP-.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Bx0-l0vO.js";import"./indicator-Cm3OrXSF.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BAESSxxJ.js";import"./useButton-xb0H-oM_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CI2ppurR.js";import"./useRenderElement-4ppdMBZS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CrL7M-s4.js";import"./createLucideIcon-ojCb-Uvu.js";import"./square-KuZiF1R3.js";import"./arrow-up-CQ1etv_P.js";import"./select-BZsjpx-9.js";/* empty css                    */import"./chevron-down-CkK83lwo.js";import"./floating-BNEmHnI0.js";import"./check-BkgrxgKh.js";import"./icon-Ma08_5ex.js";import"./SelectSeparator--n_mWMdz.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CDyS-hYu.js";import"./reason-parts-OgvL0qy-.js";import"./FloatingRootStore-YRIqWl-c.js";import"./useOpenChangeComplete-m3Xc4xOa.js";import"./index-B6PlyuTu.js";import"./index-C_lpPNCz.js";import"./useAnimationFrame-D7SiRsDd.js";import"./useOnMount-Bb0TY2a1.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-OqrsHnO9.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-QmTP_9Kj.js";import"./with-selector-Byv5YUP5.js";import"./useTimeout-mjuLVLGk.js";import"./useTransitionStatus-i8vROly5.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CnrpnwCz.js";import"./useValueAsRef-BALTNBwG.js";import"./useSetFieldFocused-DUJbyfxH.js";import"./useBaseUiId-DdAjsaWa.js";import"./getPseudoElementBounds-BWFrRKTn.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C09HQ9i2.js";import"./useOpenInteractionType-DDXmBm1g.js";import"./useTypeahead-CVugtzMn.js";import"./inertValue-D7-TYIoG.js";import"./CompositeList-CPlMh-nE.js";import"./useCompositeListItem-BDHB3BNR.js";import"./usePositioner-DpMNeaQg.js";import"./DirectionContext-36r8GnfH.js";import"./useAnchoredPopupScrollLock-ZqiGP_I1.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-C_vbjM9m.js";import"./composite-DrRmP47D.js";import"./CSPContext-BOKX2y8d.js";import"./sparkles-CUKpSIAg.js";import"./text-B6DkVU2S.js";import"./tooltip-Bwx9LwhM.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-5efiVTpq.js";import"./store-BjRqyxrY.js";import"./safePolygon-5cTcYmxi.js";import"./useFocus-kzquajmM.js";import"./usePopupHandleStore-DDA5toM2.js";import"./FloatingPortalLite-Dr3VmTUE.js";import"./useRender-Dakidp3i.js";import"./paperclip-BAzNN-bH.js";import"./plus-eAMChwQL.js";import"./book-open-CxXRPJed.js";import"./book-e5YXTEop.js";import"./textarea-bo2MWAYH.js";import"./menu-parts-B43NHjkr.js";import"./chevron-right-CgWIMItV.js";import"./circle-CHefVye0.js";import"./MenuSubmenuTrigger-DR6l_pLm.js";import"./useTriggerSwitchTransition-CfWzC023.js";import"./getHighlightReason-YZregoy1.js";import"./Separator-CUalCO5Z.js";import"./input-Copbqtuo.js";import"./Input-AEL7WDvD.js";import"./MenuList-Dum8TS7B.js";import"./CompositeItem-FeTsa7p5.js";import"./useCompositeItem-CEZSCZYF.js";import"./useTriggerFocusGuards-DaR1805Q.js";import"./filter-uAhZM8Dm.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-ZbANPwCK.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
