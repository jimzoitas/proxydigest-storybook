import{j as e,r as m}from"./iframe-cUeDJAr2.js";import{A as v,a as B,b as C}from"./ai-composer-DItlRWxY.js";import{P as R,a as E,b as k}from"./prompt-input-BTG3DlfI.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-C2D4e4_n.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Ckw7R9s3.js";import"./indicator-funaJFcq.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Dfw5bQCY.js";import"./useButton-30pBve5G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./useRenderElement-DNbPAAoI.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BmsJM-Vn.js";import"./createLucideIcon-DCsXxUry.js";import"./square-C-z89rsP.js";import"./arrow-up-Co7VwEwy.js";import"./select-CKN636L3.js";/* empty css                    */import"./chevron-down-D4JqnBAu.js";import"./floating-BNEmHnI0.js";import"./check-Dtq8lJX4.js";import"./icon-B5sfPgwL.js";import"./SelectSeparator-YcUL7yF_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Gi7MoA52.js";import"./reason-parts-B_gu3GQp.js";import"./FloatingRootStore-CPkGuuNc.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./useOnMount-D4k0xYOx.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-dSll8RvR.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C_sFRVaS.js";import"./with-selector-CE_dftTa.js";import"./useTimeout-DexAlhkd.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BjoSMSyW.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CPYSsKAf.js";import"./useValueAsRef-B6OAFcUn.js";import"./useSetFieldFocused-CLkjF-0i.js";import"./useBaseUiId-DQRWrl4_.js";import"./getPseudoElementBounds-B9SbZKtx.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CH_4Av-C.js";import"./useOpenInteractionType-Dul1TFiM.js";import"./useTypeahead-DI9K4SdV.js";import"./inertValue-Bx39I5HF.js";import"./CompositeList-Dn-B9cCX.js";import"./useCompositeListItem-CHIcGvW5.js";import"./usePositioner-Df8_mUkM.js";import"./DirectionContext-DHzQF5c-.js";import"./useAnchoredPopupScrollLock-DJYLQ-cl.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Bc7MKHk1.js";import"./composite-DrRmP47D.js";import"./CSPContext-CpRWa0ag.js";import"./sparkles-CfAHyR7b.js";import"./text-CLv4toQe.js";import"./useRender-CxL-d4V7.js";import"./paperclip-CT2kXvCp.js";import"./plus-DVCoQ6L2.js";import"./book-open-B1Rv2rzf.js";import"./book-BWZqe3P_.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DyoogDoV.js";import"./TooltipProvider-DtrANTTz.js";import"./store-C3GQbM0i.js";import"./safePolygon-CYnsCWJI.js";import"./useFocus-5l3zUP2a.js";import"./usePopupHandleStore-BGwXFo5L.js";import"./FloatingPortalLite-B_b8JIPy.js";import"./textarea-D83xy6Dg.js";import"./menu-parts-Brqhqzi3.js";import"./chevron-right-TRnPy8jD.js";import"./circle-DowI6d-l.js";import"./MenuSubmenuTrigger-Da3RH8fN.js";import"./useTriggerSwitchTransition-BNygYUuC.js";import"./getHighlightReason-CQHsZgY2.js";import"./Separator-BIzMgkqu.js";import"./input-D0i88VCK.js";import"./Input-DcqZdluT.js";import"./MenuList-C-IIYJHX.js";import"./CompositeItem-BrawzWWy.js";import"./useCompositeItem-8UEU4J0L.js";import"./useTriggerFocusGuards-BNcXYlnn.js";import"./filter-CWNa1vSo.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-B-JMCKPO.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
