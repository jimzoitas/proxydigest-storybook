import{j as e,r as m}from"./iframe-BaLKXTVZ.js";import{A as v,a as B,b as C}from"./ai-composer-BoVF0T11.js";import{P as R,a as E,b as k}from"./prompt-input-DIsvi5mM.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DvPPUhwS.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CKUcQAu4.js";import"./indicator-CkJmPYlM.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-B4fDcdFw.js";import"./useButton-4nJwHHGe.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C6mWaHgt.js";import"./useRenderElement-DAEH321m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-iJ-0sdHe.js";import"./createLucideIcon-DNtxnA9F.js";import"./square-DcHi5scf.js";import"./arrow-up-U4VZFq6j.js";import"./select-7bpWKJ26.js";/* empty css                    */import"./chevron-down-BjwREyWe.js";import"./floating-BNEmHnI0.js";import"./check-DGoJPAKZ.js";import"./icon-BRTmQYrF.js";import"./SelectSeparator-CHrz0w3s.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-ijGSgpkG.js";import"./reason-parts-C-b8wyME.js";import"./FloatingRootStore-gPLiuk2V.js";import"./useOpenChangeComplete-fLRC01VO.js";import"./index-BJYDNYpJ.js";import"./index-Br2N4uY4.js";import"./useAnimationFrame-B_VK79Jr.js";import"./useOnMount-CcAT8FYF.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-usIxXWEr.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DKOM7p2G.js";import"./with-selector-ClWjYI3R.js";import"./useTimeout-Cl7n1FGb.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CLJOv6ZZ.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-JgfR-dV3.js";import"./useValueAsRef-LzBOYc3a.js";import"./useSetFieldFocused-DDM0Stcp.js";import"./useBaseUiId-CDQFHEGJ.js";import"./getPseudoElementBounds-AGmewIRo.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DBQCBTJI.js";import"./useOpenInteractionType-r5bWtnQh.js";import"./useTypeahead-Cmg4TMpM.js";import"./inertValue-NJw3_b3K.js";import"./CompositeList-DtLmCvaP.js";import"./useCompositeListItem-B2dRk4LA.js";import"./usePositioner-cskJTQPz.js";import"./DirectionContext-DtHgm1Oz.js";import"./useAnchoredPopupScrollLock-FFng4Ity.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BlWZcWLR.js";import"./composite-DrRmP47D.js";import"./CSPContext-CJYytQhu.js";import"./sparkles-BwLG6g6I.js";import"./text-CHfDYyqs.js";import"./useRender-o7cvgOlP.js";import"./paperclip-CnfhQSbC.js";import"./plus-BiwOUGvt.js";import"./book-open-D2pM2eGs.js";import"./book-KoySWBx_.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CvfHieCR.js";import"./TooltipProvider-DG4KLwwF.js";import"./store-D-ey7KI0.js";import"./safePolygon-Ddrgy5sc.js";import"./useFocus-BYFBkbqC.js";import"./usePopupHandleStore-_vXMp92a.js";import"./FloatingPortalLite-CqBjlaBj.js";import"./textarea-DxUQLyqw.js";import"./menu-parts-B-vq-rT6.js";import"./chevron-right-DpPxSj2T.js";import"./circle-D09d7Xv4.js";import"./MenuSubmenuTrigger-CxYy_JSK.js";import"./useTriggerSwitchTransition-WZ8_fuAX.js";import"./getHighlightReason-Cv9-1ZBe.js";import"./Separator-C9XVVmgE.js";import"./input-8Hzf6JDP.js";import"./Input-DlxCFueT.js";import"./MenuList-BKExW2Xj.js";import"./CompositeItem-gtPla5_J.js";import"./useCompositeItem-_f5if5zi.js";import"./useTriggerFocusGuards-1FE1DkFb.js";import"./filter-DmkN7Y5y.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CStkjbv2.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
