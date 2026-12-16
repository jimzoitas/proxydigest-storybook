import{j as e,r as m}from"./iframe-QUvk1J-y.js";import{A as v,a as B,b as C}from"./ai-composer-EL51oEbK.js";import{P as R,a as E,b as k}from"./prompt-input-GuhcIR1M.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CfU2cStS.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BJQl0frG.js";import"./indicator-Dr_b_KN6.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-D4qPD4l8.js";import"./useButton-CClzPK5S.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CZsRifZk.js";import"./useRenderElement-CRX8oxAU.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-OBjavmMF.js";import"./createLucideIcon-Bk1c8ymN.js";import"./square-EctU3TxC.js";import"./arrow-up-BV1gMg6b.js";import"./select-CWEHqu77.js";/* empty css                    */import"./chevron-down-DDZs5xZ_.js";import"./floating-BNEmHnI0.js";import"./check-8AcTvveD.js";import"./icon-BIie0JYk.js";import"./SelectSeparator-DZ41EiW2.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BCnp-BnS.js";import"./reason-parts-BxgCihJN.js";import"./FloatingRootStore-kYGUzRHl.js";import"./useOpenChangeComplete-B3rr1_PZ.js";import"./index-CxYDJD0a.js";import"./index-CQYJ0UXn.js";import"./useAnimationFrame-B9Z1ifI0.js";import"./useOnMount-CFgvkH7l.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CpaCtWyb.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ClqUzC0d.js";import"./with-selector-BYaYN9q0.js";import"./useTimeout-BPPeNrDf.js";import"./useTransitionStatus-Ct5Q0H2F.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BDdhqu0F.js";import"./useValueAsRef-Cihm1ZR2.js";import"./useSetFieldFocused-EFQg664H.js";import"./useBaseUiId-CM5o64cH.js";import"./getPseudoElementBounds-kC5WPOvR.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DI8RPoqw.js";import"./useOpenInteractionType-DfICchlw.js";import"./useTypeahead-CPZ7o8wj.js";import"./inertValue-DON9VXWD.js";import"./CompositeList-iMtwJEZ-.js";import"./useCompositeListItem-KGUwMz7S.js";import"./usePositioner-bxa2JPuY.js";import"./DirectionContext-aL7iqEds.js";import"./useAnchoredPopupScrollLock-CyhpdFt5.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BDE7rWx0.js";import"./composite-DrRmP47D.js";import"./CSPContext-MFzI2vzI.js";import"./sparkles-QQ3ZCl5z.js";import"./text-ByzwdQC3.js";import"./tooltip-DlGNQnjh.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DmVhlNMV.js";import"./store-C5JzEmyp.js";import"./safePolygon-twb1Jcu-.js";import"./useFocus-CN0xr-U6.js";import"./usePopupHandleStore-Dc2hHNNo.js";import"./FloatingPortalLite-CueuB1NV.js";import"./useRender-DyIZ7xFJ.js";import"./paperclip-BPWInf8_.js";import"./plus-CCQXzjdz.js";import"./book-open-0HiNtNxc.js";import"./book-N3skAKZH.js";import"./textarea-COgcGLWK.js";import"./menu-parts-B0GYYVkM.js";import"./chevron-right-BwfUWK2T.js";import"./circle-D8692kDH.js";import"./MenuSubmenuTrigger-DoS2PknE.js";import"./useTriggerSwitchTransition-CpG5v5YU.js";import"./getHighlightReason--8Ks3ZxW.js";import"./Separator-mB0yP_-1.js";import"./input-DUfaIUKi.js";import"./Input-CH7ItC9S.js";import"./MenuList-DR-UZ0QM.js";import"./CompositeItem-Be024Af4.js";import"./useCompositeItem-DhcZpLPm.js";import"./useTriggerFocusGuards-br7xTSlL.js";import"./filter-_GKyLbT2.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-IE49YrMz.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
