import{j as e,r as m}from"./iframe-AF4kJqu_.js";import{A as v,a as B,b as C}from"./ai-composer-HimTONTn.js";import{P as R,a as E,b as k}from"./prompt-input-Cnm6iBPT.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BX-dvEcd.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DK6CASOg.js";import"./indicator-CNax5ZjU.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C5SGN91Z.js";import"./useButton-CdyLbwzB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./useRenderElement-CePFMshw.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-JQaY29g6.js";import"./createLucideIcon-7ofEo0Wx.js";import"./square-CiOf0qEZ.js";import"./arrow-up-Ce4qN6Dj.js";import"./select-iioQKgqK.js";/* empty css                    */import"./chevron-down-Cvp3LcN9.js";import"./floating-BNEmHnI0.js";import"./check-tb1J-awb.js";import"./icon-YvIQ3jxl.js";import"./SelectSeparator-qgap_dXH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-LyVuUUPx.js";import"./reason-parts-DrmVkHel.js";import"./FloatingRootStore-D4bN_sdW.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./useAnimationFrame-Dok3afgw.js";import"./useOnMount-BozFzCOn.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DTJ276Gr.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CuqZce6E.js";import"./with-selector-CliHaLhg.js";import"./useTimeout-cIPUXDOr.js";import"./useTransitionStatus-B3tct9_w.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-D4aOkrKb.js";import"./useValueAsRef-BmRHuvwe.js";import"./useSetFieldFocused-r6g2nYHp.js";import"./useBaseUiId-D0trDaS2.js";import"./getPseudoElementBounds-DWVGSpQd.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-D2tqD1QZ.js";import"./useOpenInteractionType-Ck5cYTnX.js";import"./useTypeahead-BM0wiChu.js";import"./inertValue-DzAA6vhM.js";import"./CompositeList-RW2QXq7U.js";import"./useCompositeListItem-BXcbchSc.js";import"./usePositioner-BRadm5rf.js";import"./DirectionContext-BZ2gYeFV.js";import"./useAnchoredPopupScrollLock-D7QI2a96.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-2V4acI_s.js";import"./composite-DrRmP47D.js";import"./CSPContext-CtRjbJaJ.js";import"./sparkles-CieFCHZa.js";import"./text-BUMQxYJb.js";import"./tooltip-DgrWOU1A.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DMXQbBZk.js";import"./store-H3Yt2u8L.js";import"./safePolygon-BRgwKIJq.js";import"./useFocus-CCdP0r9U.js";import"./usePopupHandleStore-DFbUcDRj.js";import"./FloatingPortalLite-DckKG-34.js";import"./useRender-tzuM8g60.js";import"./paperclip-DDY2Y7Wh.js";import"./plus-Pcy_z420.js";import"./book-open-B9ZFIIHx.js";import"./book-8CTNx-Qx.js";import"./textarea-C74RfV1e.js";import"./menu-parts-MXCooTbX.js";import"./chevron-right-DShArFT_.js";import"./circle-BOC_Ds2A.js";import"./MenuSubmenuTrigger-Cff9RAW4.js";import"./useTriggerSwitchTransition-8c2Rt1ji.js";import"./getHighlightReason-DWwHlFsI.js";import"./Separator-B7x_qP7u.js";import"./input-BNFy2exz.js";import"./Input-NjaEPvCg.js";import"./MenuList-B68wZ4dM.js";import"./CompositeItem-Cq8zS8b2.js";import"./useCompositeItem-aT-Wcpkm.js";import"./useTriggerFocusGuards-Caac9dkf.js";import"./filter-B8a5LU9z.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-D2y2VebB.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
