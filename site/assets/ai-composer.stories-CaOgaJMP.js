import{j as e,r as m}from"./iframe-BhKa0GNu.js";import{A as v,a as B,b as C}from"./ai-composer-BxYm3yEj.js";import{P as R,a as E,b as k}from"./prompt-input-B71jBGxZ.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DxgJkkad.js";import"./preload-helper-PPVm8Dsz.js";import"./button-v_esq0Nx.js";import"./indicator-D_gpqQPh.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Dz92-CQ8.js";import"./useButton-DZ6D0Hct.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DvAeRvgl.js";import"./useRenderElement-5fdFf-l4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-qoaSIgfG.js";import"./createLucideIcon-BwX9JT-m.js";import"./square-HWj6GcW-.js";import"./arrow-up-DNQG4OhB.js";import"./select-D9yr7udd.js";/* empty css                    */import"./chevron-down-Ch0-EW4g.js";import"./floating-BNEmHnI0.js";import"./check-Dhc74TfD.js";import"./icon-CXx0NYg5.js";import"./SelectSeparator-DEvnbo7G.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-2TlmVSW0.js";import"./reason-parts-Bz69Grpi.js";import"./FloatingRootStore-DVe5wp24.js";import"./useOpenChangeComplete-kuUdN9_i.js";import"./index-C_3Wkv_i.js";import"./index-CcSskDXK.js";import"./useAnimationFrame-DV8Kk6ex.js";import"./useOnMount-D93ZSx1R.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CvHCnpj9.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-C9FsSXtY.js";import"./with-selector-D76mLH9U.js";import"./useTimeout-B3EjDRAO.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CCL0Hog4.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-C8_DKq76.js";import"./useValueAsRef-bi8NAT9g.js";import"./useLabelableId-D6i3XZx9.js";import"./useBaseUiId-B7Zp4TeC.js";import"./getPseudoElementBounds-D-7FyfSy.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B-hL8IzN.js";import"./useOpenInteractionType-C-5wci9n.js";import"./useTypeahead-BRJuX0zg.js";import"./inertValue-yPW4rS82.js";import"./CompositeList-D2CI37_2.js";import"./useCompositeListItem-Cyra49Vd.js";import"./usePositioner-B8huDF1S.js";import"./DirectionContext-C78ilktf.js";import"./useAnchoredPopupScrollLock-Csf58eBv.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CeNmQ-Iq.js";import"./composite-DrRmP47D.js";import"./CSPContext-CiPKR5Kb.js";import"./sparkles-C5qw0Ezh.js";import"./text-Dnak-EF1.js";import"./useRender-Chyj5-Zg.js";import"./plus-DPuo8bDJ.js";import"./book-open-DS8A0bb5.js";import"./book-RsyBo9Wa.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-BColAd6e.js";import"./TooltipProvider-D0wq_3jc.js";import"./store-bwDXshci.js";import"./safePolygon-CI3AlAMh.js";import"./useFocus-BzZKnyfm.js";import"./usePopupHandleStore-CMLcGYGM.js";import"./FloatingPortalLite-DYJBHt_4.js";import"./textarea-Ca9BQtjP.js";import"./menu-parts-DuLcwpH7.js";import"./chevron-right-K_fsY3TJ.js";import"./circle-DsZDmW76.js";import"./MenuSubmenuTrigger-CDW-jujM.js";import"./useTriggerSwitchTransition-DPVWoFH5.js";import"./getHighlightReason-C3g38VFI.js";import"./Separator-DJPIagJx.js";import"./input-BkZVaIlX.js";import"./Input-DAuCxE6R.js";import"./MenuList-CV_lbjqy.js";import"./CompositeItem-DBPjHSaG.js";import"./useCompositeItem-BfzzEvL3.js";import"./useTriggerFocusGuards-I49Xb1d5.js";import"./filter-D1MnoS2z.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CIk_rauk.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
