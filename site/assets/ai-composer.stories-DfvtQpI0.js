import{j as e,r as m}from"./iframe-V06HJdK_.js";import{A as v,a as B,b as C}from"./ai-composer-DIj608Jq.js";import{P as R,a as E,b as k}from"./prompt-input-btttajUn.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-rr9jAHzC.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Dj1pU9Cy.js";import"./indicator-CDXQtxwV.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-r3vrc-BQ.js";import"./useButton-ERvNOMVz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-t8Dv-PTp.js";import"./useRenderElement-BlP6vld-.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-5BCGmSfJ.js";import"./createLucideIcon-DPWUeVTS.js";import"./square-BhFIX3a4.js";import"./arrow-up-CuyR8wNR.js";import"./select-DtYjP1Wm.js";/* empty css                    */import"./chevron-down-DHjw7cos.js";import"./floating-BNEmHnI0.js";import"./check-CutJiDhM.js";import"./icon-5JchRHlo.js";import"./SelectSeparator-CAYk0SUy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-B77scDzX.js";import"./reason-parts-DIkCOB6o.js";import"./FloatingRootStore-D8VLIvXn.js";import"./useOpenChangeComplete-BnjwVmJV.js";import"./index-CWz8S3mx.js";import"./index-AWjvUj55.js";import"./useAnimationFrame-CR9wg-Qk.js";import"./useOnMount-DZvbq-zy.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-WgN2Loua.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-ZzMua6RU.js";import"./with-selector-C746CyUb.js";import"./useTimeout-kkpHo-pI.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BU44-aeI.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BqTcfynJ.js";import"./useValueAsRef-BlcKJec_.js";import"./useLabelableId-RAtCH8K4.js";import"./useBaseUiId-BZcoGFV5.js";import"./getPseudoElementBounds-V7rT5XYu.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-B5GCCfOF.js";import"./useOpenInteractionType-DgLQXPun.js";import"./useTypeahead-DzkNk3xo.js";import"./inertValue-CXa8bl6j.js";import"./CompositeList-CyiqzRqj.js";import"./useCompositeListItem-D6F3lAW1.js";import"./usePositioner-D3ENuDqn.js";import"./DirectionContext-BpjKQnTz.js";import"./useAnchoredPopupScrollLock-Cv6ubFhc.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-mB8MryDl.js";import"./composite-DrRmP47D.js";import"./CSPContext-Cl68Hwuq.js";import"./sparkles-BdT9QYjU.js";import"./text-COIdOXzL.js";import"./useRender-DpbXPDyf.js";import"./plus-P1-NRBe0.js";import"./book-open-BPe-lsA4.js";import"./book-Bjb1LJSc.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-D8HGv-zW.js";import"./TooltipProvider-Cg-_o9UF.js";import"./store-INJir0Sv.js";import"./safePolygon-BX8t9mb0.js";import"./useFocus-qMpfn2x1.js";import"./usePopupHandleStore-CzVtlqgG.js";import"./FloatingPortalLite-BpzuB1Bb.js";import"./textarea-SikxA_zE.js";import"./menu-parts-Cfa9_GOg.js";import"./chevron-right-w_fC4V5i.js";import"./circle-5UTtmCem.js";import"./MenuSubmenuTrigger-CTvjBZqL.js";import"./useTriggerSwitchTransition-WK0n2IrX.js";import"./getHighlightReason-B74aZdwB.js";import"./Separator--pOhNLkx.js";import"./input-C44cyx3S.js";import"./Input-Dk4-voOh.js";import"./MenuList-BLRYIeRp.js";import"./CompositeItem-4lo_kP6U.js";import"./useCompositeItem-CeH9A0gY.js";import"./useTriggerFocusGuards-BQU602pF.js";import"./filter-CgU-OcNU.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-C2pCbFCz.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
