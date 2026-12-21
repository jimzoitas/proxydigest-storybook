import{j as e,r as m}from"./iframe-D-7bNzFQ.js";import{A as v,a as B,b as C}from"./ai-composer-DLf4q5oT.js";import{P as R,a as E,b as k}from"./prompt-input-CHneXjzZ.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DINxMnxw.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CaZ28yUb.js";import"./indicator-Di6VtI1f.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-riEBxgSm.js";import"./useButton-CynFp1VN.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-B-YYriIZ.js";import"./useRenderElement-DZvVul5M.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DEQQn7Lk.js";import"./createLucideIcon-DlZ9xp8i.js";import"./square-C5hrl1-e.js";import"./arrow-up-Nxpgu53E.js";import"./select-BcIsR3mF.js";/* empty css                    */import"./chevron-down-D9742F15.js";import"./floating-BNEmHnI0.js";import"./check-DbvuT-UL.js";import"./icon-DLhRRibV.js";import"./SelectSeparator-BSDqy1yU.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-JghT9aen.js";import"./reason-parts-CEISLJPp.js";import"./FloatingRootStore-CNGz27Ui.js";import"./useOpenChangeComplete-B-hid6yJ.js";import"./index-Q_wDmxOh.js";import"./index-BTfDaife.js";import"./useAnimationFrame-i1sXnJGl.js";import"./useOnMount-CX_fv4g4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Bk2TYOsI.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DC3BF6aX.js";import"./with-selector-BiZI3JDW.js";import"./useTimeout-AFqO6kWS.js";import"./useTransitionStatus-DQ4zB358.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Ch_Vi2IA.js";import"./useValueAsRef-C1TJ-IiA.js";import"./useSetFieldFocused-CnC3aJjz.js";import"./useBaseUiId-wX45ayG6.js";import"./getPseudoElementBounds-BoL1t4o1.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Du7fnKRv.js";import"./useOpenInteractionType-CvXfC-z3.js";import"./useTypeahead-WVZwGIIF.js";import"./inertValue-B00rISMg.js";import"./CompositeList-D_IcZqc_.js";import"./useCompositeListItem-DLzv6xEB.js";import"./usePositioner-BWW0UJjz.js";import"./DirectionContext-DFGte4C7.js";import"./useAnchoredPopupScrollLock-B9fcsi8O.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-P6XQA03i.js";import"./composite-DrRmP47D.js";import"./CSPContext-Dg08Qx04.js";import"./sparkles-BnjdqW2f.js";import"./text-DzIlQcRs.js";import"./tooltip--8O6cDeK.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DLRnNgFH.js";import"./store-hl5H9Bky.js";import"./safePolygon-Dlgv2jT5.js";import"./useFocus-Bz8EPw-T.js";import"./usePopupHandleStore-eGZD_b0j.js";import"./FloatingPortalLite-B2JLTiCe.js";import"./useRender-84WCNqX4.js";import"./paperclip-dZoR0FRX.js";import"./plus-TeuVhc_w.js";import"./book-open-DJr3Uhrv.js";import"./book-TflLRIrd.js";import"./textarea-DC2FNImN.js";import"./menu-parts-ClV-5OAJ.js";import"./chevron-right-D_jtB1_J.js";import"./circle-yVCYQHPG.js";import"./MenuSubmenuTrigger-Dyw2X8_y.js";import"./useTriggerSwitchTransition-CfX6FYg5.js";import"./getHighlightReason-BSFzo4iG.js";import"./Separator-C8eb8PyJ.js";import"./input-BvVermln.js";import"./Input-C0WlD6gr.js";import"./MenuList-CKvGcNYT.js";import"./CompositeItem-CfgIA3nW.js";import"./useCompositeItem-Camz-SRa.js";import"./useTriggerFocusGuards-MsqbTLne.js";import"./filter-DVkcwXlC.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BjZBh63o.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
