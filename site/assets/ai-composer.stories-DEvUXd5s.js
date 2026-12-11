import{j as e,r as m}from"./iframe-D5_-_7b-.js";import{A as v,a as B,b as C}from"./ai-composer-DhCEZl5N.js";import{P as R,a as E,b as k}from"./prompt-input-BqYlHPya.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-B5BE_UYg.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BngmDp-4.js";import"./indicator-CGf1IFQL.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DtSPK8_9.js";import"./useButton-N2ogYsly.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DW-Qtnzg.js";import"./useRenderElement-DizQH-lk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-C_xMNBxc.js";import"./createLucideIcon-DnJSehmv.js";import"./square-BVmUJyWb.js";import"./arrow-up-B4BjWQ7X.js";import"./select-BoSYn493.js";/* empty css                    */import"./chevron-down-CxM88dz6.js";import"./floating-BNEmHnI0.js";import"./check-Bfa3kCNZ.js";import"./icon-BYxLAn4n.js";import"./SelectSeparator-B_dp0Fz1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DEtOgf3e.js";import"./reason-parts-BcpASX9V.js";import"./FloatingRootStore-DOIRT6zv.js";import"./useOpenChangeComplete-B-z6Gomc.js";import"./index-j_raf0my.js";import"./index-Cg44na39.js";import"./useAnimationFrame-CAmTLbA9.js";import"./useOnMount-BiORA3HB.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BDTZwqMU.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-fRw4DeQi.js";import"./with-selector-DLC24Vbx.js";import"./useTimeout-CtmQKy2y.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cz3AhB68.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-q42S5S1s.js";import"./useValueAsRef-BPmmDdZL.js";import"./useSetFieldFocused-Bq5qke83.js";import"./useBaseUiId-CAAr7KqR.js";import"./getPseudoElementBounds-D-6Z6lLm.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Bi4jDh3J.js";import"./useOpenInteractionType-DchFalSb.js";import"./useTypeahead-BkoRoD-4.js";import"./inertValue-DswLe6_6.js";import"./CompositeList-DWi2p4Z3.js";import"./useCompositeListItem-BiyfPf-S.js";import"./usePositioner-Cr8c7bYn.js";import"./DirectionContext-BYwSUOap.js";import"./useAnchoredPopupScrollLock-CAwcmW03.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-UiahR-x0.js";import"./composite-DrRmP47D.js";import"./CSPContext-B-r9d2Ar.js";import"./sparkles-C_UjFsLl.js";import"./text-BJgL88Ul.js";import"./useRender-BjZLshrO.js";import"./paperclip-CnIlbHVo.js";import"./plus-CJeYjf85.js";import"./book-open-DdMzS8X8.js";import"./book-XSx1you3.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-CghIHQj5.js";import"./TooltipProvider-CjncBO0w.js";import"./store-B9dN9T5m.js";import"./safePolygon-BDDBi4Sz.js";import"./useFocus-BUeUSxEy.js";import"./usePopupHandleStore-DBihsyNl.js";import"./FloatingPortalLite-BBTWPUQP.js";import"./textarea-DYja5e7C.js";import"./menu-parts-Cm6Y305y.js";import"./chevron-right-CB2VzBIl.js";import"./circle-C9ueup0Q.js";import"./MenuSubmenuTrigger-D-EiXcsr.js";import"./useTriggerSwitchTransition-DLVWkHe0.js";import"./getHighlightReason-BEbovaY-.js";import"./Separator-ZjjAxwwu.js";import"./input-DOCkih8I.js";import"./Input-ChhkNYQe.js";import"./MenuList-CKgATM_5.js";import"./CompositeItem-DQPnaEAL.js";import"./useCompositeItem-BhQ2s1jz.js";import"./useTriggerFocusGuards-Lbowv5wb.js";import"./filter-CKivqMMT.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-3XcMZwzc.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
