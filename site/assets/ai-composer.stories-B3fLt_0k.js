import{j as e,r as m}from"./iframe-0dJlRYZZ.js";import{A as v,a as B,b as C}from"./ai-composer-BOGQ9hOX.js";import{P as R,a as E,b as k}from"./prompt-input-BZ94o30e.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CUVNI84O.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BUNy-xLS.js";import"./indicator-CI9rDRj6.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BTwk_0Wm.js";import"./useButton-BrDcSRri.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./useRenderElement-CtfoaApe.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CHPRFdzp.js";import"./createLucideIcon-CVjIjz0e.js";import"./square-kDdM-jPQ.js";import"./arrow-up-k5ki3E-2.js";import"./select-B6YqXOi1.js";/* empty css                    */import"./chevron-down-yLPGzqYm.js";import"./floating-BNEmHnI0.js";import"./check-CpS6JdUW.js";import"./icon-hV-CKqC9.js";import"./SelectSeparator-Byz3qsuC.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-B3n-bvvY.js";import"./reason-parts-Crp4-T2R.js";import"./FloatingRootStore-Cgbg79qz.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./useAnimationFrame-CmnxM63w.js";import"./useOnMount-C0VX5Oeu.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CQrjhIGv.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BW83Wz31.js";import"./with-selector--FgN9Yh9.js";import"./useTimeout-9B4iuANR.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CnMSzv5o.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DYIX7e2R.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./useSetFieldFocused-u7vmTETK.js";import"./useBaseUiId-w07AeG6P.js";import"./getPseudoElementBounds-DEdVWD3L.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CcyQFOIq.js";import"./useOpenInteractionType-BF_2Daej.js";import"./useTypeahead-7VK10n3U.js";import"./inertValue-CcvJbnC8.js";import"./CompositeList-B9lrq-Xe.js";import"./useCompositeListItem-DE2ZZf3i.js";import"./usePositioner-DVoHLx5w.js";import"./DirectionContext-BLqdx_EC.js";import"./useAnchoredPopupScrollLock-DnkG7W_m.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BcOlzUwA.js";import"./composite-DrRmP47D.js";import"./CSPContext-C4JzXDn2.js";import"./sparkles-BZ0hDB-z.js";import"./text-DOxVBgFq.js";import"./useRender-CR5RJLhi.js";import"./paperclip-ynajOUOE.js";import"./plus-QG8KAvcJ.js";import"./book-open-Chtvj0Qb.js";import"./book-DrOVT7vC.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-BnZbse3Q.js";import"./TooltipProvider-DFCcIL8q.js";import"./store-DEZ7v_so.js";import"./safePolygon-DhbdgVEQ.js";import"./useFocus-D15sRn4d.js";import"./usePopupHandleStore-gn5uD9Tq.js";import"./FloatingPortalLite-C20-Omii.js";import"./textarea-CrD_3OC3.js";import"./menu-parts-C2bcyJg6.js";import"./chevron-right-gUm2DAdf.js";import"./circle-ChveJsXK.js";import"./MenuSubmenuTrigger-r1M5_9eZ.js";import"./useTriggerSwitchTransition-BWQXb8SB.js";import"./getHighlightReason-DP37FSQ-.js";import"./Separator-CXAgEiHf.js";import"./input-D3SrKgzY.js";import"./Input-Cj6TTo0z.js";import"./MenuList-lYht_upg.js";import"./CompositeItem-txel0U66.js";import"./useCompositeItem-Bs2zReLs.js";import"./useTriggerFocusGuards-DKe4CezV.js";import"./filter-BpQgaDiB.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DYyr5wF8.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
