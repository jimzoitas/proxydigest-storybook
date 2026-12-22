import{j as e,r as m}from"./iframe-BoFvwZ_z.js";import{A as v,a as B,b as C}from"./ai-composer-C0eTCWGT.js";import{P as R,a as E,b as k}from"./prompt-input-Z-X1NIp3.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CaeHWSEc.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CGPoJrmL.js";import"./loader-circle-u0UeDO1d.js";import"./createLucideIcon-w4K3RC7v.js";import"./sparkle-DrKzqWE4.js";import"./plus-C2mY5nsH.js";import"./sparkles-0QZTPcLa.js";import"./indicator-CX1O0tZB.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BLatih9R.js";import"./useButton-BIpOFsOv.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-D9PLWPfG.js";import"./useRenderElement-BlTF8QMs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./square-BDzTexi-.js";import"./arrow-up-BODRfJMk.js";import"./select-x81rR7ZU.js";/* empty css                    */import"./chevron-down-gOnvCANw.js";import"./floating-BNEmHnI0.js";import"./check-Dy51aUtB.js";import"./icon-A2oeG5mR.js";import"./SelectSeparator-ho02l2Bl.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BWkWErrc.js";import"./reason-parts-BrnBRUwd.js";import"./FloatingRootStore-BGnDm86T.js";import"./useOpenChangeComplete-JHrhsJtC.js";import"./index-qocHUfK2.js";import"./index-C2Vl5HY8.js";import"./useAnimationFrame-S666-2mt.js";import"./useOnMount-Yhc9111a.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DKArfAZy.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CgJka2z7.js";import"./with-selector-DjCCC1Jc.js";import"./useTimeout-CgmL7EOZ.js";import"./useTransitionStatus-p027k2SE.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BMcCD8Hy.js";import"./useValueAsRef-CX3BV7-N.js";import"./useSetFieldFocused-BcB8nATV.js";import"./useBaseUiId-Ban0aTrJ.js";import"./getPseudoElementBounds-dP1JILtq.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DA2Ri49U.js";import"./useOpenInteractionType-CY0wWaJp.js";import"./useTypeahead-CsTk4GVg.js";import"./inertValue-CaaieSYX.js";import"./CompositeList-DQPfbZ5x.js";import"./useCompositeListItem-DgMAAj7P.js";import"./usePositioner-Cd59otKf.js";import"./DirectionContext-BF8gwR1H.js";import"./useAnchoredPopupScrollLock-wLolPHmy.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BLLYRHFw.js";import"./composite-DrRmP47D.js";import"./CSPContext-V99PX1w2.js";import"./text-BLCLC883.js";import"./tooltip-CLPXte0x.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-27rC1S3r.js";import"./store-BSZ0lvNb.js";import"./safePolygon-CGEchP5e.js";import"./useFocus-B28qOwEh.js";import"./usePopupHandleStore-DGOw_r75.js";import"./FloatingPortalLite-DyhN4Td3.js";import"./useRender-DTv5buBI.js";import"./paperclip-BVhFTnL8.js";import"./book-open-CtBoS_Rx.js";import"./book-BBS-SrrA.js";import"./textarea-CUenRpkG.js";import"./menu-parts-tuPxBAno.js";import"./chevron-right-BNh56Qd1.js";import"./circle-BSYL3bK-.js";import"./MenuSubmenuTrigger-DHlHEoRy.js";import"./useTriggerSwitchTransition-Crk-514w.js";import"./getHighlightReason-NMV3aeQZ.js";import"./Separator-B8b0cRBe.js";import"./input--2S665nw.js";import"./Input-D1s83s1c.js";import"./MenuList-B_JBkf2D.js";import"./CompositeItem-BlZIo6q3.js";import"./useCompositeItem-D55K-nBe.js";import"./useTriggerFocusGuards-D66S1Kb_.js";import"./filter-m7f-nO4v.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-_4lGwtKe.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
