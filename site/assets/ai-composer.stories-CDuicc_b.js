import{j as e,r as m}from"./iframe-BPGouvLw.js";import{A as v,a as B,b as C}from"./ai-composer-CLMlTkio.js";import{P as R,a as E,b as k}from"./prompt-input-t92TD0K3.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DAJ2R7Yl.js";import"./preload-helper-PPVm8Dsz.js";import"./button-ilC99hon.js";import"./indicator-DU3BkvYz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-75kCqhTq.js";import"./useButton-BcBEsQqy.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dx9FNnYd.js";import"./useRenderElement-BbhTPWob.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CyMFB_H_.js";import"./createLucideIcon-CHu2mqGg.js";import"./square-BFz6Uv6Z.js";import"./arrow-up-D-L4fLtb.js";import"./select-GoA_BSv3.js";/* empty css                    */import"./chevron-down-z3J4g9DC.js";import"./floating-BNEmHnI0.js";import"./check-DYQ-poKQ.js";import"./icon-CwucD04v.js";import"./SelectSeparator-Dqou_Phn.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DwNUmSWs.js";import"./reason-parts-DeNH6qh5.js";import"./FloatingRootStore-CabiR0Hq.js";import"./useOpenChangeComplete-CTcHSCpk.js";import"./index-BcRuAIKh.js";import"./index-auf59AFv.js";import"./useAnimationFrame-BhPbIPxK.js";import"./useOnMount-CZ9jfaz0.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BYxRumDQ.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-U4rjPJG0.js";import"./with-selector-DtaI40IU.js";import"./useTimeout-CNmWIG4t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DszJV1Uw.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-z-oxjvbI.js";import"./useValueAsRef-DLcJ6GLm.js";import"./useSetFieldFocused-CCMLDw1k.js";import"./useBaseUiId-BfYoEHC1.js";import"./getPseudoElementBounds-Br7MEved.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-I8Bpo_Wk.js";import"./useOpenInteractionType-ZsVARkNu.js";import"./useTypeahead-BAnl2HX_.js";import"./inertValue-ByZ4NeJy.js";import"./CompositeList-lyVBmlvy.js";import"./useCompositeListItem-DhUBEqx5.js";import"./usePositioner-BcQAQZrL.js";import"./DirectionContext-Cg4h4JR4.js";import"./useAnchoredPopupScrollLock-Ct1fBuO-.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Dhvwknrl.js";import"./composite-DrRmP47D.js";import"./CSPContext-CgIedB2X.js";import"./sparkles-MXxApJnG.js";import"./text-BgJFQhbe.js";import"./useRender-u_enCu_s.js";import"./paperclip-Cq_DIIkE.js";import"./plus-t_AUJ78U.js";import"./book-open-BwECdfgH.js";import"./book-B1Volj8Q.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-quK6Dhyh.js";import"./TooltipProvider-a_W4fjJQ.js";import"./store-C0vU-cPa.js";import"./safePolygon-cJhix0jm.js";import"./useFocus-r0Yl0f4W.js";import"./usePopupHandleStore-DBGs3dai.js";import"./FloatingPortalLite-6ztb8Jtx.js";import"./textarea-B8e1a1uw.js";import"./menu-parts-D6dqS7B3.js";import"./chevron-right-B-M9cJy7.js";import"./circle-CQcpW0yb.js";import"./MenuSubmenuTrigger-BSH1TTH0.js";import"./useTriggerSwitchTransition-C0OIZJzN.js";import"./getHighlightReason-kkMPWsnt.js";import"./Separator-DGl5JKVh.js";import"./input-UxdxW4KN.js";import"./Input-D1S7lOsa.js";import"./MenuList-CSyYDdcW.js";import"./CompositeItem-CR0YETTH.js";import"./useCompositeItem-D1HrBbLf.js";import"./useTriggerFocusGuards-D2fzYlkx.js";import"./filter-2BxjVxJK.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D5o14SLO.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
