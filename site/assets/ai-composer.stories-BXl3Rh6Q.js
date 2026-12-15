import{j as e,r as m}from"./iframe-Dy0HJEfK.js";import{A as v,a as B,b as C}from"./ai-composer-CJ1wHJyF.js";import{P as R,a as E,b as k}from"./prompt-input-HbR6GU85.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-FqMvYS3l.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CTgKgHRp.js";import"./indicator-C2CHsEzH.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CG_v3aXx.js";import"./useButton-CLHA4EzI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D04SNEy9.js";import"./useRenderElement-B0MWwh5Y.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cj78KrYB.js";import"./createLucideIcon-BdSMfhIF.js";import"./square-C_ir88RW.js";import"./arrow-up-DN4GzIZN.js";import"./select-BRm1hPAD.js";/* empty css                    */import"./chevron-down-Djpa4UD-.js";import"./floating-BNEmHnI0.js";import"./check-mFs9e010.js";import"./icon-Bcd-0IWQ.js";import"./SelectSeparator-C3-Q3qbK.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-B_3jAz6V.js";import"./reason-parts-ClNXJpRT.js";import"./FloatingRootStore-DGfnr8vB.js";import"./useOpenChangeComplete-CFy-A2Jf.js";import"./index-t8yarmUK.js";import"./index-COZFvgRz.js";import"./useAnimationFrame-C8y0bZVs.js";import"./useOnMount-DuQyQp5Q.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DETg7Riq.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DWk8koQ4.js";import"./with-selector-DthGAVoj.js";import"./useTimeout-DsX1w8tw.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DPT6hmZ8.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B1HwtzTe.js";import"./useValueAsRef-CsaJrdyT.js";import"./useSetFieldFocused-DDQ9_vCV.js";import"./useBaseUiId-D29YLuz9.js";import"./getPseudoElementBounds-ln4cc58h.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D2jE_97s.js";import"./useOpenInteractionType-FMfe129J.js";import"./useTypeahead-EtnEeqVG.js";import"./inertValue-J4x5TwRb.js";import"./CompositeList-BQqAutJI.js";import"./useCompositeListItem-BFfgZxXN.js";import"./usePositioner-Bnuqqu42.js";import"./DirectionContext-DBQ4fUTE.js";import"./useAnchoredPopupScrollLock-BgUWTsI2.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-C-pyS153.js";import"./composite-DrRmP47D.js";import"./CSPContext-CHmeOblZ.js";import"./sparkles-Sw4Evfi1.js";import"./text-d6Tai4T8.js";import"./useRender-Dp2HFBDv.js";import"./paperclip-CDYwtbVi.js";import"./plus-DgZIfg2E.js";import"./book-open-B5iuS02-.js";import"./book-0ZSBmqMq.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DS3gq5IP.js";import"./TooltipProvider-BfEqdejl.js";import"./store-BhFhvF61.js";import"./safePolygon-Bsae66-r.js";import"./useFocus-DXHG88Kp.js";import"./usePopupHandleStore-BmwKwgXs.js";import"./FloatingPortalLite-Cix6Rrpj.js";import"./textarea-DFaMfJvM.js";import"./menu-parts-Db0ttiwT.js";import"./chevron-right-DvaZ_3nJ.js";import"./circle-BOQzMWpL.js";import"./MenuSubmenuTrigger-RzZ6tWJB.js";import"./useTriggerSwitchTransition-CY4YOdfe.js";import"./getHighlightReason-H-VIVSCY.js";import"./Separator-B4mS3Z1F.js";import"./input-DEqxDjzU.js";import"./Input-DLKfDMsp.js";import"./MenuList-C_yvwCVs.js";import"./CompositeItem-COa4ng3F.js";import"./useCompositeItem-KeWlH8N9.js";import"./useTriggerFocusGuards-Dc-8dlNY.js";import"./filter-Ci-iShhi.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BqXZT1p4.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
