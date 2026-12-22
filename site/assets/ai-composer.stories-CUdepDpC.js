import{j as e,r as m}from"./iframe-Dxr7CVIE.js";import{A as v,a as B,b as C}from"./ai-composer-B1IZJSxA.js";import{P as R,a as E,b as k}from"./prompt-input-DHr5qAnr.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BC0B2YLq.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C_Z56_9y.js";import"./indicator-C6ppfOV4.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DiufFq6A.js";import"./useButton-L8v5M9ol.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CUi-MD0V.js";import"./useRenderElement-DvoHItal.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DKeoubP4.js";import"./createLucideIcon-Cwx1vhk1.js";import"./square-aFfdQJba.js";import"./arrow-up-Dpd70thd.js";import"./select-CNdFXHYI.js";/* empty css                    */import"./chevron-down-Dq-eTG48.js";import"./floating-BNEmHnI0.js";import"./check-55kQhKNh.js";import"./icon-DlLqIqpY.js";import"./SelectSeparator-eYLyrUQ_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CyFaTYeR.js";import"./reason-parts-BFoQs12W.js";import"./FloatingRootStore-Zf4nKGeW.js";import"./useOpenChangeComplete-BozKz8Hs.js";import"./index-BOLwkZTI.js";import"./index-CJ9iHKvi.js";import"./useAnimationFrame-BVHBBlDP.js";import"./useOnMount-jO5yLTcY.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Cx8VfdJV.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BLlTy3cE.js";import"./with-selector-DjFx6Pp6.js";import"./useTimeout-C7URB-Lg.js";import"./useTransitionStatus-3ZiMSfgv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DHT2m9Qa.js";import"./useValueAsRef-ogD5FjGB.js";import"./useSetFieldFocused-DuejbcXQ.js";import"./useBaseUiId-DYi_bsYB.js";import"./getPseudoElementBounds-CKPY5J2R.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CY08bFCS.js";import"./useOpenInteractionType-CB5VPUx-.js";import"./useTypeahead-etFLtPRK.js";import"./inertValue-B1XldobL.js";import"./CompositeList-COE-lpMG.js";import"./useCompositeListItem-DTKjuBRj.js";import"./usePositioner-Ck2op_yL.js";import"./DirectionContext-hiIylarO.js";import"./useAnchoredPopupScrollLock-yRe6KBjU.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BIatfnJi.js";import"./composite-DrRmP47D.js";import"./CSPContext-DziSJ9M4.js";import"./sparkles-Byip3dJn.js";import"./text-DaIHlmSn.js";import"./tooltip-D6x8lnQQ.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DtAKS2dE.js";import"./store-CaqJTLtn.js";import"./safePolygon-BkmjwbUA.js";import"./useFocus-CW56JPPF.js";import"./usePopupHandleStore-B6sxngwG.js";import"./FloatingPortalLite-NuidKsAp.js";import"./useRender-DF-cvTnJ.js";import"./paperclip-r0ohYFNh.js";import"./plus-BnipTUuE.js";import"./book-open-BQ2jXKpu.js";import"./book-j5jS5X3B.js";import"./textarea-DuS6MNQk.js";import"./menu-parts-B-uB3BEq.js";import"./chevron-right-DuzwYmJb.js";import"./circle-BbWYH8At.js";import"./MenuSubmenuTrigger-mT7CDl9b.js";import"./useTriggerSwitchTransition-DQTtC0-m.js";import"./getHighlightReason-CntIelZU.js";import"./Separator-FNAIZPhb.js";import"./input-CJTVddNO.js";import"./Input-BbRvk2Eg.js";import"./MenuList-BggSJ2vw.js";import"./CompositeItem-CcOd_FRn.js";import"./useCompositeItem-DnSQXZVp.js";import"./useTriggerFocusGuards-Wto24-O9.js";import"./filter-B4iAha6j.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-jkQvQxVP.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
