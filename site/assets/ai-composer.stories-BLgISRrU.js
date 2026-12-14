import{j as e,r as m}from"./iframe-DPaEzrMo.js";import{A as v,a as B,b as C}from"./ai-composer-YPHbNwle.js";import{P as R,a as E,b as k}from"./prompt-input-BoDQOtF2.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-BN4QocKy.js";import"./preload-helper-PPVm8Dsz.js";import"./button-NqDHUb7V.js";import"./indicator-CaxXxjlT.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CtqfX3Z5.js";import"./useButton-BcysyLJh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./useRenderElement-CzBTMrVL.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-HGgp5TZB.js";import"./createLucideIcon-BUKqAUcn.js";import"./square-Dx_yuAxJ.js";import"./arrow-up-CRxp7HKS.js";import"./select-D5Ghk3Zr.js";/* empty css                    */import"./chevron-down-CZkxWCSZ.js";import"./floating-BNEmHnI0.js";import"./check-DYVDknI5.js";import"./icon-nI-2_x0u.js";import"./SelectSeparator-D1l2SJEk.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-z7goUzA3.js";import"./reason-parts-D0OCKYtD.js";import"./FloatingRootStore-CCrGa3Ey.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./useOnMount-DD-hxsCY.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-oKRsxdVM.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-qmJ0LJS4.js";import"./with-selector-BxC2Qqwv.js";import"./useTimeout-8HAifabT.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CEjBXVWN.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Br8Ghq1M.js";import"./useValueAsRef-Bwbc20dV.js";import"./useSetFieldFocused-omHOk2Sp.js";import"./useBaseUiId-B_fGnev6.js";import"./getPseudoElementBounds-4jOsKpT0.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D8Fa4_kB.js";import"./useOpenInteractionType-Dx9BWY_Q.js";import"./useTypeahead-vdo8CaHd.js";import"./inertValue-BrA86y3Z.js";import"./CompositeList-DZtzXdXC.js";import"./useCompositeListItem-DLuNV0gu.js";import"./usePositioner-DWWCUSqB.js";import"./DirectionContext-BKURTUlF.js";import"./useAnchoredPopupScrollLock-B5SqZsGx.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CZ0ConEe.js";import"./composite-DrRmP47D.js";import"./CSPContext-C-eoZHP9.js";import"./sparkles-OQtfVJoT.js";import"./text-imJTwJpi.js";import"./useRender-BKBvUHTq.js";import"./paperclip-WxsoTn4B.js";import"./plus-rISSxPdk.js";import"./book-open-Bkdi9r-k.js";import"./book-C4aM3cZI.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DFxemlOI.js";import"./TooltipProvider-D4_j30Zy.js";import"./store-C5vfKCrK.js";import"./safePolygon-CPaApdWu.js";import"./useFocus-UTj37vlb.js";import"./usePopupHandleStore-BoNc2IqS.js";import"./FloatingPortalLite-D8_EBsrq.js";import"./textarea-DfnePNBW.js";import"./menu-parts-B8GiLR_d.js";import"./chevron-right-Dx1VAsde.js";import"./circle-DgyzZFGA.js";import"./MenuSubmenuTrigger-DdpQgLfi.js";import"./useTriggerSwitchTransition-B9SHfNSf.js";import"./getHighlightReason-DgWh23US.js";import"./Separator-BTdG9IyV.js";import"./input-BuOsKT1t.js";import"./Input-xjqnJlNx.js";import"./MenuList-BIDJilG-.js";import"./CompositeItem-BW0OLjIH.js";import"./useCompositeItem-CDlLX6da.js";import"./useTriggerFocusGuards-kcY9JsI0.js";import"./filter-polOzQAo.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D-QjWTAc.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
