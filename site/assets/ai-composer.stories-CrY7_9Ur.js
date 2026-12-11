import{j as e,r as m}from"./iframe-bx1BQzm6.js";import{A as v,a as B,b as C}from"./ai-composer-DqRC5bk7.js";import{P as R,a as E,b as k}from"./prompt-input-E9llGyJN.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-Bgz6o24y.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dte70y47.js";import"./indicator-Drxyi4MV.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Cba2JScv.js";import"./useButton-Ba9Czrrh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-9pcHsK5O.js";import"./useRenderElement-D0oljFZp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DmzFjDHV.js";import"./createLucideIcon-B-QvU1tI.js";import"./square-aGbyILtj.js";import"./arrow-up-Dv78X1yt.js";import"./select-Dq5vO9Hd.js";/* empty css                    */import"./chevron-down-UTN5wRwx.js";import"./floating-BNEmHnI0.js";import"./check-DosVc6EI.js";import"./icon-BmTf0PiB.js";import"./SelectSeparator-CgZz22db.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BENhK0Zn.js";import"./reason-parts-Dnz53NAh.js";import"./FloatingRootStore-BzpfVwP3.js";import"./useOpenChangeComplete-CdV3QwN4.js";import"./index-xTWx6iXD.js";import"./index-BxRpWlUK.js";import"./useAnimationFrame-Dz6uLpnZ.js";import"./useOnMount-C6B4gTt3.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-I97tKfGM.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DFRUqh6P.js";import"./with-selector-CO1OmYH1.js";import"./useTimeout-DYCiqA3v.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cj0FRuTx.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-l_lzF0Fx.js";import"./useValueAsRef-CNz25wvN.js";import"./useSetFieldFocused-TNzBohPL.js";import"./useBaseUiId-BMeNzec2.js";import"./getPseudoElementBounds-7Elt58Sx.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CQ-tgJpf.js";import"./useOpenInteractionType-DGlPU9KK.js";import"./useTypeahead-Pcpcfooy.js";import"./inertValue-D3Nmoc8f.js";import"./CompositeList-CdeSN778.js";import"./useCompositeListItem-CCoFBI6s.js";import"./usePositioner-Cl9DveIb.js";import"./DirectionContext-DwXBHn6f.js";import"./useAnchoredPopupScrollLock-D2Jret7B.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-B_vIj8Yh.js";import"./composite-DrRmP47D.js";import"./CSPContext-dUIGeZXg.js";import"./sparkles-CjacWxUN.js";import"./text-B-7qnwAZ.js";import"./useRender-DbXroS5Q.js";import"./paperclip-Dog2hiZx.js";import"./plus-Aux5xSWI.js";import"./book-open-NZe5T9_2.js";import"./book-B6IdG98X.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CQlfToM2.js";import"./TooltipProvider-i7HhfSF0.js";import"./store-Ccrvqmow.js";import"./safePolygon-Hv1GYpXL.js";import"./useFocus-BrKcoAfA.js";import"./usePopupHandleStore-D8RzqS7n.js";import"./FloatingPortalLite-WHowzOpj.js";import"./textarea-C--TXsY0.js";import"./menu-parts-DFv7bFYa.js";import"./chevron-right-CiYJev5x.js";import"./circle-CFQFPP9r.js";import"./MenuSubmenuTrigger-Dd9oz5yV.js";import"./useTriggerSwitchTransition-CXC6GTMa.js";import"./getHighlightReason-D12HPg0_.js";import"./Separator-Cno-y6rQ.js";import"./input-BlPn_oYI.js";import"./Input-Bg81SXre.js";import"./MenuList-BA-lwxk1.js";import"./CompositeItem-BODk_jfD.js";import"./useCompositeItem-D5j10qeO.js";import"./useTriggerFocusGuards-B2e0VOxV.js";import"./filter-D3OMGGI_.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-B9_Q4GZG.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
