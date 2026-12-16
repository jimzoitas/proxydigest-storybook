import{j as e,r as m}from"./iframe-CS3kSfm4.js";import{A as v,a as B,b as C}from"./ai-composer-DXpj8B0P.js";import{P as R,a as E,b as k}from"./prompt-input-HdjkiOHd.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-D1qn8JSC.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DedoYbun.js";import"./indicator-Bpy9eehD.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BPazXtge.js";import"./useButton-YFNugRXZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BxyFeXel.js";import"./useRenderElement-9gsvmruX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-7Xl2bO6j.js";import"./createLucideIcon-BkL0hUNu.js";import"./square-BVHrfv2c.js";import"./arrow-up-BwnyXc1N.js";import"./select-CZzrN_em.js";/* empty css                    */import"./chevron-down-BZr1e4RO.js";import"./floating-BNEmHnI0.js";import"./check-CXtEHDRh.js";import"./icon-Cat6nw_U.js";import"./SelectSeparator-Ba1s82GW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CZNVDXpZ.js";import"./reason-parts-BmLHy4pd.js";import"./FloatingRootStore-Cig8HuzD.js";import"./useOpenChangeComplete-XPl8W6Kt.js";import"./index-9EZoFpgR.js";import"./index-_S8MUjfu.js";import"./useAnimationFrame-D2iwu7vL.js";import"./useOnMount-CxZ_zbKU.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-ptmNBKyU.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-Dnk8TNoh.js";import"./with-selector-BPtE8txf.js";import"./useTimeout-Ctqf9_Zz.js";import"./useTransitionStatus--zUaM00B.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BwYzAGV1.js";import"./useValueAsRef-D4chax2g.js";import"./useSetFieldFocused-DeZBMq1-.js";import"./useBaseUiId-GI3z-vzD.js";import"./getPseudoElementBounds-rgYURuuG.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-ebpmlmrM.js";import"./useOpenInteractionType-BLvY8nYy.js";import"./useTypeahead-u-XekpNt.js";import"./inertValue-D5e2zPU-.js";import"./CompositeList-CxyW8QXU.js";import"./useCompositeListItem-qhgxsH18.js";import"./usePositioner-CwHUaWLd.js";import"./DirectionContext-D40uWz50.js";import"./useAnchoredPopupScrollLock-blMh5-qA.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Ccjs9Nvu.js";import"./composite-DrRmP47D.js";import"./CSPContext-DzVVK5ER.js";import"./sparkles-uGao3fLI.js";import"./text-BiltemyS.js";import"./tooltip-BqQ7hfEh.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CS-3e1d1.js";import"./store-CoeZZcVH.js";import"./safePolygon-Ckjulq_G.js";import"./useFocus-DNougcQA.js";import"./usePopupHandleStore-C1p3y1cE.js";import"./FloatingPortalLite-sjtz-LV5.js";import"./useRender-Dq9xfSSj.js";import"./paperclip-CWoug-ov.js";import"./plus-BdK78UoV.js";import"./book-open-DlJ9zn7p.js";import"./book-BbSWRwhp.js";import"./textarea-CcAsdz6j.js";import"./menu-parts-ChFZpLkc.js";import"./chevron-right-DWrkSr2Q.js";import"./circle-CISCgNoz.js";import"./MenuSubmenuTrigger-DcjM1bQ_.js";import"./useTriggerSwitchTransition-BncI4-2Q.js";import"./getHighlightReason-CU7otSS8.js";import"./Separator-ClnKk6zx.js";import"./input-BTvZ-Hj5.js";import"./Input-Ba_E1r1_.js";import"./MenuList-w76-F66N.js";import"./CompositeItem-x4FPvLfz.js";import"./useCompositeItem-CXUVbJoa.js";import"./useTriggerFocusGuards-CL0daRWy.js";import"./filter-_qG59z5Z.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Cb_mBsZZ.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
