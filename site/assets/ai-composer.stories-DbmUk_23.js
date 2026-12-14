import{j as e,r as m}from"./iframe-BoKmal37.js";import{A as v,a as B,b as C}from"./ai-composer-DYo9ZR_o.js";import{P as R,a as E,b as k}from"./prompt-input-CMHbBxC5.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DO9iRu3Q.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CwoS5J10.js";import"./indicator-D_BHI7EN.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-KD4cC_r7.js";import"./useButton-DoSxRSrh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-rr3doCLQ.js";import"./useRenderElement--7wbqivH.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B1OTpYYh.js";import"./createLucideIcon-DGnR6i5e.js";import"./square-47b-Ym6e.js";import"./arrow-up-U64gRuHp.js";import"./select-CWyCpieH.js";/* empty css                    */import"./chevron-down-7GFgzRFR.js";import"./floating-BNEmHnI0.js";import"./check-DTfig5Tq.js";import"./icon-B6XmJcD_.js";import"./SelectSeparator-CtcYJ5RL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DkWQ3Awh.js";import"./reason-parts-DlQXkloK.js";import"./FloatingRootStore-CGb7ibj8.js";import"./useOpenChangeComplete-B5cZq8e9.js";import"./index-CjAr7QnP.js";import"./index-BHd8oUH9.js";import"./useAnimationFrame-cxghULwK.js";import"./useOnMount-B3EognQt.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BR2X5egf.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-FSAP1RMO.js";import"./with-selector-CPAqP17f.js";import"./useTimeout-CH7IJNrN.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BvptUQzi.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-gLTV26S_.js";import"./useValueAsRef-DsQJubK9.js";import"./useSetFieldFocused-B7tMFsS6.js";import"./useBaseUiId-DrPWo2yB.js";import"./getPseudoElementBounds-DwZ6o-YD.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BNqvqEcQ.js";import"./useOpenInteractionType-Wzyrf-l5.js";import"./useTypeahead-DTMyz2jq.js";import"./inertValue-DXTdNiSv.js";import"./CompositeList-CBvDRWYd.js";import"./useCompositeListItem-PGOtOcD6.js";import"./usePositioner-BcyHelQl.js";import"./DirectionContext-CLCizIR2.js";import"./useAnchoredPopupScrollLock-MZMSEeBj.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BPjjYl5m.js";import"./composite-DrRmP47D.js";import"./CSPContext-D-5HkQWK.js";import"./sparkles-D9kYKYb4.js";import"./text-DbzV-C2-.js";import"./useRender-BYbPOVf9.js";import"./paperclip-CwpKcji2.js";import"./plus-CEr6bYKw.js";import"./book-open-Cs76pj5x.js";import"./book-CZ4P_1xQ.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-C4SYL1NO.js";import"./TooltipProvider-WfxxVjLz.js";import"./store-LXd43gM2.js";import"./safePolygon-5Q20Qu8I.js";import"./useFocus-D-Swwuxh.js";import"./usePopupHandleStore-cBpD9D2T.js";import"./FloatingPortalLite-BZfQ1D6-.js";import"./textarea-DO2kLqoE.js";import"./menu-parts-6x4o7kTD.js";import"./chevron-right-BNs7O-oA.js";import"./circle-CaIvjjH1.js";import"./MenuSubmenuTrigger-CU_nwikt.js";import"./useTriggerSwitchTransition-Digf_3Hy.js";import"./getHighlightReason-G4WSE_QT.js";import"./Separator-CtdDaJpy.js";import"./input-CCHiBLV7.js";import"./Input-sy4oimKf.js";import"./MenuList-CR67IwBh.js";import"./CompositeItem-DxxCj8qX.js";import"./useCompositeItem-BwIdSP-L.js";import"./useTriggerFocusGuards-eOf9yGEl.js";import"./filter-CtcI4Oqw.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-PfFeBOLL.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
