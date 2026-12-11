import{j as e,r as m}from"./iframe-DYGtioNv.js";import{A as v,a as B,b as C}from"./ai-composer-47HIPoMP.js";import{P as R,a as E,b as k}from"./prompt-input-8JOuWjQt.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-CkU05Vi2.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Df2jT0fJ.js";import"./indicator-C7QwPkG8.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DJEJvCoY.js";import"./useButton-CZC1Taps.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BXLmo7rr.js";import"./useRenderElement-DR3yhRnt.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BjWcAAyD.js";import"./createLucideIcon-B30igjAy.js";import"./square-DY1oYQHK.js";import"./arrow-up-BSYDuIg9.js";import"./select-BT4aj5sB.js";/* empty css                    */import"./chevron-down-C6lFJiyr.js";import"./floating-BNEmHnI0.js";import"./check-Bvi6csq7.js";import"./icon-ZeIAIOMe.js";import"./SelectSeparator-BT4W8ftS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CQ5uYeNt.js";import"./reason-parts-DHJMwsQt.js";import"./FloatingRootStore-C3be6JX-.js";import"./useOpenChangeComplete-J8EMYJEZ.js";import"./index-CCW05IfG.js";import"./index-PRhq--oT.js";import"./useAnimationFrame-BSs2bGIB.js";import"./useOnMount-B-3VP2wt.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CR3ggEkW.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CGOFJCXM.js";import"./with-selector-BSskySs7.js";import"./useTimeout-Do_ZeejS.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-D_J_jPTp.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CQKkEWc5.js";import"./useValueAsRef-D7f4RCu5.js";import"./useSetFieldFocused-CrNVGihK.js";import"./useBaseUiId-NKF3W0KO.js";import"./getPseudoElementBounds-BJlTpbzW.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-MzWuq7IR.js";import"./useOpenInteractionType-Ci_5a6JB.js";import"./useTypeahead-CRp3znBJ.js";import"./inertValue-GICdfivF.js";import"./CompositeList-CHeb6D-K.js";import"./useCompositeListItem-DCSq_mVc.js";import"./usePositioner-BwrgRt0m.js";import"./DirectionContext-2P05GK62.js";import"./useAnchoredPopupScrollLock-C_KrHU0K.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-N-oV0ow1.js";import"./composite-DrRmP47D.js";import"./CSPContext-BlKws8uR.js";import"./sparkles-5G5tMULn.js";import"./text-CkclscpC.js";import"./useRender-BbLL4HO0.js";import"./paperclip-VUCMCM5T.js";import"./plus-D1yzo_XX.js";import"./book-open-BlSyF2Ld.js";import"./book-RiurUra0.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DzFVR5xY.js";import"./TooltipProvider-X0oB4fQa.js";import"./store-D_tAk4w5.js";import"./safePolygon-G0NNuTRR.js";import"./useFocus-Cr_RS8qW.js";import"./usePopupHandleStore-BUu457le.js";import"./FloatingPortalLite-DpXmVHVa.js";import"./textarea-BKUL0rsn.js";import"./menu-parts-BiqJ0dPu.js";import"./chevron-right-Cy7iqHnE.js";import"./circle-B7qsTIGy.js";import"./MenuSubmenuTrigger-CftTAWM0.js";import"./useTriggerSwitchTransition-CY3XOl3_.js";import"./getHighlightReason-B5t51-Lk.js";import"./Separator-6Qu0IVOP.js";import"./input-DeAEI-xx.js";import"./Input-LOXT-S9D.js";import"./MenuList-Do7WAza8.js";import"./CompositeItem-D8s30gB4.js";import"./useCompositeItem-tvSeadZo.js";import"./useTriggerFocusGuards-DIpeFpOt.js";import"./filter-Bz83o_ip.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CCZlTttv.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
