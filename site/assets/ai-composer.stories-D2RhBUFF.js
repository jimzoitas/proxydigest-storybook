import{j as e,r as m}from"./iframe-DrVHGQTi.js";import{A as v,a as B,b as C}from"./ai-composer-CewwVYrW.js";import{P as R,a as E,b as k}from"./prompt-input-DQFwDmIV.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BfXttt6a.js";import"./preload-helper-PPVm8Dsz.js";import"./button-C_gTV0_I.js";import"./indicator-lPTLts2z.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BoxyJSz5.js";import"./useButton-CqohSufa.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DdFFTorP.js";import"./useRenderElement-BqAFaMvb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Car49W5z.js";import"./createLucideIcon-DOHvgQcE.js";import"./square-BSbFgGdf.js";import"./arrow-up-D9npef5r.js";import"./select-Cczs0MQw.js";/* empty css                    */import"./chevron-down-CNrMuK5h.js";import"./floating-BNEmHnI0.js";import"./check-AmQ5LvWo.js";import"./icon-BYdd94EH.js";import"./SelectSeparator-B0nsGij3.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-PdSI9bqg.js";import"./reason-parts-KXV5NgUz.js";import"./FloatingRootStore-CS2Smsa1.js";import"./useOpenChangeComplete-wVZLChxe.js";import"./index-Bn9Vl61y.js";import"./index-2KtG9tYN.js";import"./useAnimationFrame-DtCf9y7L.js";import"./useOnMount-8SjbiXHe.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CGIy5z1j.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-wqCX8BAK.js";import"./with-selector-BsU0TJXl.js";import"./useTimeout-Pvs290cT.js";import"./useTransitionStatus-S3jYX3vo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cj7gOvEl.js";import"./useValueAsRef-C9D_JNRH.js";import"./useSetFieldFocused-2as7A0Qs.js";import"./useBaseUiId-VOMxHd2G.js";import"./getPseudoElementBounds-kdqyEtS2.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BmzHuZ4_.js";import"./useOpenInteractionType-B6jBe0vo.js";import"./useTypeahead-CdlXtuBc.js";import"./inertValue-Bc_Hv35y.js";import"./CompositeList-CCe6LTYm.js";import"./useCompositeListItem-BVdM7yC5.js";import"./usePositioner-BrPzx-k6.js";import"./DirectionContext-D6QFpV7Y.js";import"./useAnchoredPopupScrollLock-BKM9uPIi.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-VyjNHP31.js";import"./composite-DrRmP47D.js";import"./CSPContext-DF6mm1Iw.js";import"./sparkles-D1zCTipK.js";import"./text-E_JVvYki.js";import"./tooltip-aJmhmkLX.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-7eSmx_le.js";import"./store-C-5NtYCD.js";import"./safePolygon-ADcfes9t.js";import"./useFocus-B8246p3u.js";import"./usePopupHandleStore-DU0r-Jfs.js";import"./FloatingPortalLite-CHvXxFeg.js";import"./useRender-D3zMH--z.js";import"./paperclip-DdKAPoI1.js";import"./plus-CKucN07O.js";import"./book-open-UKB-lSRF.js";import"./book-Cs0p_6K9.js";import"./textarea-DwieMxxb.js";import"./menu-parts-qHfp-beX.js";import"./chevron-right-2Vocrnyw.js";import"./circle-t2IpKOaw.js";import"./MenuSubmenuTrigger-iD-F8u3C.js";import"./useTriggerSwitchTransition-BBcyvB_A.js";import"./getHighlightReason-BHTtcjB-.js";import"./Separator-DykHxGPh.js";import"./input-_0ptePIV.js";import"./Input-hgREbsZN.js";import"./MenuList-w95tPDjG.js";import"./CompositeItem-BDKPB4-S.js";import"./useCompositeItem-CwgVZSlA.js";import"./useTriggerFocusGuards-CgFtDggW.js";import"./filter-DgOpqwCy.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CPcrCcjZ.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
