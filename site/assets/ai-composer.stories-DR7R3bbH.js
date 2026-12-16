import{j as e,r as m}from"./iframe-IrDTGiWi.js";import{A as v,a as B,b as C}from"./ai-composer-kd5zKhGs.js";import{P as R,a as E,b as k}from"./prompt-input-BzD4P0Co.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-x3KWKWnq.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CeyALXJN.js";import"./indicator-DMFvx-2A.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BWLdQl3K.js";import"./useButton-CXhKe4zg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-AihMj8VP.js";import"./useRenderElement-CPCQbTbF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B-5C-GSg.js";import"./createLucideIcon-CDeiKUBa.js";import"./square-Bub0xzPl.js";import"./arrow-up-eZYk94-4.js";import"./select-DA_gHxYb.js";/* empty css                    */import"./chevron-down-DGSnAI0u.js";import"./floating-BNEmHnI0.js";import"./check-Dk8m_sYN.js";import"./icon-DYl9YUhq.js";import"./SelectSeparator-BK3G_MtF.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-hdnxuyf-.js";import"./reason-parts-bZI5Q683.js";import"./FloatingRootStore-BBL8cxwe.js";import"./useOpenChangeComplete-Bh1BeCL1.js";import"./index-CS9r_v_1.js";import"./index-D6et2Ewu.js";import"./useAnimationFrame-DMVsKf-k.js";import"./useOnMount-Dflp9aT-.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DYGbkr1B.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DK07hTNQ.js";import"./with-selector-BAjighfD.js";import"./useTimeout-BgI6cLjt.js";import"./useTransitionStatus-BW4SZMFc.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-ulFlMTAJ.js";import"./useValueAsRef-CX8Ga49Y.js";import"./useSetFieldFocused-DA72ME_U.js";import"./useBaseUiId-BFHsJs3M.js";import"./getPseudoElementBounds-DYD3GKeX.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BOG0-026.js";import"./useOpenInteractionType-BM37SVmV.js";import"./useTypeahead-ajQdHTfS.js";import"./inertValue-BEwELs3w.js";import"./CompositeList-DRjlYxS8.js";import"./useCompositeListItem-B6NzK_Gi.js";import"./usePositioner-DywVRy8_.js";import"./DirectionContext-C60_knaI.js";import"./useAnchoredPopupScrollLock-DNqjXG5z.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-C5NyGTv8.js";import"./composite-DrRmP47D.js";import"./CSPContext-uRf08vFZ.js";import"./sparkles-C1-NJxCm.js";import"./text-Dj43avJQ.js";import"./tooltip-BTuw-6Xu.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BUjVtlIx.js";import"./store-C1iqk8lW.js";import"./safePolygon-znpFOq1d.js";import"./useFocus-ChT9OXDI.js";import"./usePopupHandleStore-DnbHAuSM.js";import"./FloatingPortalLite-BJiu6RnC.js";import"./useRender-DPN7cyCy.js";import"./paperclip-D4Y4qhxQ.js";import"./plus-Br4aMJuG.js";import"./book-open-BVZWzjYw.js";import"./book-CYOMdPht.js";import"./textarea-Bkl7tzxT.js";import"./menu-parts-U9s0X4_R.js";import"./chevron-right-EbVtWpKD.js";import"./circle-C076fS7Z.js";import"./MenuSubmenuTrigger-BdhMgehX.js";import"./useTriggerSwitchTransition-D2dtmrI1.js";import"./getHighlightReason-DLbvhZqW.js";import"./Separator-BI4Bzusy.js";import"./input-DwSrLHfV.js";import"./Input-Bph5XGEu.js";import"./MenuList-91i-EgKX.js";import"./CompositeItem-C6XyvTuH.js";import"./useCompositeItem-CXaHeRGz.js";import"./useTriggerFocusGuards-DyiL0Llu.js";import"./filter-BnHmeeg_.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BtYJuHh4.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
