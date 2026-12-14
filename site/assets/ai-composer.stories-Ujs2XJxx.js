import{j as e,r as m}from"./iframe-C8-gJaEX.js";import{A as v,a as B,b as C}from"./ai-composer-Di9SQzg0.js";import{P as R,a as E,b as k}from"./prompt-input-DL_BZv4V.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-B0MTCwu-.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CrpnPeyE.js";import"./indicator-DkGwCW3K.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DTfcq8G5.js";import"./useButton-B-Jk93wF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./useRenderElement-B1a987xY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BSh8P0KM.js";import"./createLucideIcon-8jEwiKCC.js";import"./square-CNYmxQDV.js";import"./arrow-up-wnY2jDH6.js";import"./select-DTeFmTKw.js";/* empty css                    */import"./chevron-down-B6cFB8Ga.js";import"./floating-BNEmHnI0.js";import"./check-BJrQ-w9e.js";import"./icon-BcOOz2Us.js";import"./SelectSeparator-Bx_-nm2y.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-C5tNOIiv.js";import"./reason-parts-DGgv2k_x.js";import"./FloatingRootStore-BcWtts7K.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./useOnMount-DbkGkVlj.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DVQ3BbnG.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-IZJcfvwc.js";import"./with-selector-BSTh95Tu.js";import"./useTimeout-x_5MXzUm.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-igc8mYTs.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-B2KuxWTF.js";import"./useValueAsRef-Br9c4tah.js";import"./useSetFieldFocused-C2LDFymF.js";import"./useBaseUiId-DoaJYOxc.js";import"./getPseudoElementBounds-BoAy3FU5.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-C8rstfQA.js";import"./useOpenInteractionType-CnZhw9cq.js";import"./useTypeahead-D_j_Gbim.js";import"./inertValue-CKBTbzpn.js";import"./CompositeList-DsqYwirn.js";import"./useCompositeListItem-B62vAZ1N.js";import"./usePositioner-CDN0LUUI.js";import"./DirectionContext-BNuQJnqc.js";import"./useAnchoredPopupScrollLock-zxijG4XG.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DQ-76esz.js";import"./composite-DrRmP47D.js";import"./CSPContext-DJSsM5Uv.js";import"./sparkles-BIPnTUPh.js";import"./text-Bj2_WLXZ.js";import"./useRender-DjXjySLk.js";import"./paperclip-MA-hR3nN.js";import"./plus-johI-ui1.js";import"./book-open-Dvn56VBw.js";import"./book-Bza4zuag.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-Hz3SqUws.js";import"./TooltipProvider-C5IA-PWR.js";import"./store-DnEWBaYv.js";import"./safePolygon-f_1AMAds.js";import"./useFocus-KjNvwvxi.js";import"./usePopupHandleStore-COrpx1j8.js";import"./FloatingPortalLite-BZZ3WTem.js";import"./textarea-D_mQ4gBO.js";import"./menu-parts-r8H_DPlO.js";import"./chevron-right-CJa9TxNj.js";import"./circle-kwIFdeP6.js";import"./MenuSubmenuTrigger-DVo6Ylyw.js";import"./useTriggerSwitchTransition-D3EsQ8mU.js";import"./getHighlightReason-n6aRP0l7.js";import"./Separator-rqtxDHT_.js";import"./input-BfPuKLtf.js";import"./Input-Cqre5sHM.js";import"./MenuList-DRIflEDD.js";import"./CompositeItem-DLoyspGo.js";import"./useCompositeItem-BAeUO2_r.js";import"./useTriggerFocusGuards-LmcNM_Eb.js";import"./filter-Bl_hEPV8.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CkBN9Iqx.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
