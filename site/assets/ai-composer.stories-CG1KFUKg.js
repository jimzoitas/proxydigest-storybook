import{j as e,r as m}from"./iframe-BOeViK3F.js";import{A as v,a as B,b as C}from"./ai-composer-CKu3zSxh.js";import{P as R,a as E,b as k}from"./prompt-input-I6MmJnMg.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CYE8Hi4B.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DSRFKrLQ.js";import"./indicator-Ci3J-CKJ.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DbLw-6Za.js";import"./useButton-u_f0FtJ1.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BWamCV5m.js";import"./useRenderElement-CunoHyVm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cs7xFb2i.js";import"./createLucideIcon-CnpZjl7h.js";import"./square-C__EWd71.js";import"./arrow-up-CowbA0qT.js";import"./select-Djp0BmQp.js";/* empty css                    */import"./chevron-down-CgKIm4j5.js";import"./floating-BNEmHnI0.js";import"./check-RIguMvIS.js";import"./icon-BxRMvjVA.js";import"./SelectSeparator-B0tuX3Ry.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BQZGObWF.js";import"./reason-parts-DJ6yU_Kx.js";import"./FloatingRootStore-D09T-XRi.js";import"./useOpenChangeComplete-DJzH64cT.js";import"./index-EhnpiE3I.js";import"./index-BLA9hec2.js";import"./useAnimationFrame-DhG3GlBo.js";import"./useOnMount-CNo1-Rxv.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-D_vRC_4r.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BKmzl7DZ.js";import"./with-selector-iPJOBHOF.js";import"./useTimeout-D_AVHOK7.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DtgshQTz.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CvBwikK2.js";import"./useValueAsRef-B52oWguO.js";import"./useLabelableId-D4lmm_7V.js";import"./useBaseUiId-BtN52xcA.js";import"./getPseudoElementBounds-DYWVQ0ge.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-PJHAD-Tr.js";import"./useOpenInteractionType-BfmA0C81.js";import"./useTypeahead-Do4bDVul.js";import"./inertValue-CNgW5Qnh.js";import"./CompositeList-BfbkCMIY.js";import"./useCompositeListItem-DtpShkMz.js";import"./usePositioner-BD5FmkfV.js";import"./DirectionContext--eRjRrIC.js";import"./useAnchoredPopupScrollLock-BmIWICKo.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-C_OomFCv.js";import"./composite-DrRmP47D.js";import"./CSPContext-wB8RpepJ.js";import"./sparkles-Dkd_SCy0.js";import"./text-Lm3MtPKf.js";import"./useRender-DHS8OZvd.js";import"./plus-DeiouVNz.js";import"./book-open-DFwxavmt.js";import"./book-DWnY-rqo.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DR6-7IW6.js";import"./TooltipProvider-zPAvEE7P.js";import"./store-DTE3N7o8.js";import"./safePolygon-Cibno8HQ.js";import"./useFocus-Bg9Wm5bs.js";import"./usePopupHandleStore-C18nUEdA.js";import"./FloatingPortalLite-BiS6jvvx.js";import"./textarea-LbAuc4kq.js";import"./menu-parts-CxkJP-qj.js";import"./chevron-right-B7qISwbm.js";import"./circle-CAxveVKJ.js";import"./MenuSubmenuTrigger-D4XEth4g.js";import"./useTriggerSwitchTransition-QxGbXwZy.js";import"./getHighlightReason-BsrFVbTU.js";import"./Separator-BITRWQnN.js";import"./input-BEcnQmR3.js";import"./Input-BKzNf0aO.js";import"./MenuList-BonrSJyA.js";import"./CompositeItem-DRh-n027.js";import"./useCompositeItem-BT2ZP33l.js";import"./useTriggerFocusGuards-tYlPl1Ne.js";import"./filter-BMdCdaig.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-b4hFy1sV.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
