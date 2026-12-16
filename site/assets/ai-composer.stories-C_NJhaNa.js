import{j as e,r as m}from"./iframe--tQF9L0Q.js";import{A as v,a as B,b as C}from"./ai-composer-CQRVbCKk.js";import{P as R,a as E,b as k}from"./prompt-input-Dby2A6Ge.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BSnWoy4K.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DEnWqN-8.js";import"./indicator-BC_a2Ntk.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DaUgu42T.js";import"./useButton-CfoydsCM.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CECrRE43.js";import"./useRenderElement-DoyzuBCm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CAsEVwO2.js";import"./createLucideIcon-uVY4LbOK.js";import"./square-fjpobwZy.js";import"./arrow-up-CeyMNxaL.js";import"./select-CIvrn7fd.js";/* empty css                    */import"./chevron-down-Hz9BIsUJ.js";import"./floating-BNEmHnI0.js";import"./check-Bh9CgBNs.js";import"./icon-CAgUfb0y.js";import"./SelectSeparator-tX5PLxg8.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-ncz1ITOG.js";import"./reason-parts-WXlEnI3Y.js";import"./FloatingRootStore-B7dpRLTW.js";import"./useOpenChangeComplete-DdfLAuKw.js";import"./index-DtGGPHrH.js";import"./index-DJPCl39Z.js";import"./useAnimationFrame-DUdnO0Ie.js";import"./useOnMount-cEvhoCqE.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DTLGyVN7.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BabQ5pPe.js";import"./with-selector-D8DC32LS.js";import"./useTimeout-BVc6vdA_.js";import"./useTransitionStatus-B48Rk3-o.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BqbDyJmB.js";import"./useValueAsRef-BtZ-J0NF.js";import"./useSetFieldFocused-dV8nFdqz.js";import"./useBaseUiId-k_fz_SQe.js";import"./getPseudoElementBounds-wvzkYD47.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DeYQTMtY.js";import"./useOpenInteractionType-SNoeGs7C.js";import"./useTypeahead-CVBzYAS9.js";import"./inertValue-B2aEd7f7.js";import"./CompositeList-YGM_Qnxx.js";import"./useCompositeListItem-BJPWc04z.js";import"./usePositioner-CBe7j8oy.js";import"./DirectionContext-xm8TjQ1k.js";import"./useAnchoredPopupScrollLock-Bjpp85eN.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BuAIxtHf.js";import"./composite-DrRmP47D.js";import"./CSPContext-C3ntsGVc.js";import"./sparkles-ChdZ8Mx6.js";import"./text-VvUyHNwI.js";import"./tooltip-QxV9ci-c.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CaKY2so7.js";import"./store-D2E6d0Z0.js";import"./safePolygon-BEMCFqYs.js";import"./useFocus-8NhVPH34.js";import"./usePopupHandleStore-CPkV9M5j.js";import"./FloatingPortalLite-N2EMdS9x.js";import"./useRender-D4ymGN2Y.js";import"./paperclip-DN9qKmQf.js";import"./plus-BAxrHtl0.js";import"./book-open-Dydjin_9.js";import"./book-DpA1f6q9.js";import"./textarea-VoT2n3oX.js";import"./menu-parts-DTyFeoKw.js";import"./chevron-right-D3PtKU-P.js";import"./circle-D1CCT5uK.js";import"./MenuSubmenuTrigger-gWv2joxf.js";import"./useTriggerSwitchTransition-DM_zOmpz.js";import"./getHighlightReason-CDpjVPPf.js";import"./Separator-CQuGBokC.js";import"./input-b3dfIrLj.js";import"./Input-lZy4iBap.js";import"./MenuList-I5wsyKaY.js";import"./CompositeItem-C8bLfEaX.js";import"./useCompositeItem--e6jVMyA.js";import"./useTriggerFocusGuards-C2OuZgtC.js";import"./filter-5VzYZ8gl.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CTSY58ye.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
