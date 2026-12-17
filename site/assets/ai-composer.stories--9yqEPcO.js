import{j as e,r as m}from"./iframe-CcA-K3iZ.js";import{A as v,a as B,b as C}from"./ai-composer-BIS9qbs0.js";import{P as R,a as E,b as k}from"./prompt-input-DmyvcQC5.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-h4589R9X.js";import"./preload-helper-PPVm8Dsz.js";import"./button-J8XNYuqU.js";import"./indicator-qPCj90Df.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DS6TAN8I.js";import"./useButton-DgcuMSl5.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./useRenderElement-C62I_SIs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BtjL0jSM.js";import"./createLucideIcon-BhiiPzRF.js";import"./square-CHJWhCrA.js";import"./arrow-up-DkIStZZZ.js";import"./select-COLDnFh2.js";/* empty css                    */import"./chevron-down-C3P-K806.js";import"./floating-BNEmHnI0.js";import"./check-BjpkNzvj.js";import"./icon-Cr_ImhRE.js";import"./SelectSeparator-Ui86PvCb.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CzCQ3iqE.js";import"./reason-parts-4_3bomI6.js";import"./FloatingRootStore-BmviFWkV.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./useAnimationFrame-kSzZBx6D.js";import"./useOnMount-BGZOLqa5.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DPG_AU6i.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-ABNbIhGU.js";import"./with-selector-DFQIZxBE.js";import"./useTimeout-BlCfipDM.js";import"./useTransitionStatus-C0--u-VL.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BXU857uv.js";import"./useValueAsRef-DMQ7HHg1.js";import"./useSetFieldFocused-CSkoAB1o.js";import"./useBaseUiId-CFXOoR-P.js";import"./getPseudoElementBounds-D3hvUGow.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CKhFOs2Z.js";import"./useOpenInteractionType-kywdlNVF.js";import"./useTypeahead--nHJbpbF.js";import"./inertValue-pHSPJViV.js";import"./CompositeList-DWAg5IMr.js";import"./useCompositeListItem-D56jN7p2.js";import"./usePositioner-occ3hYkP.js";import"./DirectionContext-DTgzKQjn.js";import"./useAnchoredPopupScrollLock-D1S9zRQS.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-9kkviijy.js";import"./composite-DrRmP47D.js";import"./CSPContext-BXXTHWWB.js";import"./sparkles-CywqJDqQ.js";import"./text-FzUQJPXt.js";import"./tooltip-z56qLzQc.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BgCic9LL.js";import"./store-BLMwkBbw.js";import"./safePolygon-_fIl-01B.js";import"./useFocus-DUrt_qF8.js";import"./usePopupHandleStore-CgeD_fzA.js";import"./FloatingPortalLite-yMqxjbTP.js";import"./useRender-C4XCv22d.js";import"./paperclip-_TuIPIwa.js";import"./plus-hgWVLyE6.js";import"./book-open-ve25Uqtj.js";import"./book-Bs8RIghe.js";import"./textarea-DrEZ5K6W.js";import"./menu-parts-Bn1OAsLu.js";import"./chevron-right-B_RzqQm7.js";import"./circle-mGK-RhVx.js";import"./MenuSubmenuTrigger-TWrTlc8J.js";import"./useTriggerSwitchTransition-TcVolJxy.js";import"./getHighlightReason--k82TNIB.js";import"./Separator-DFPI6OkA.js";import"./input-DwAtwn5V.js";import"./Input-DHGBJyHN.js";import"./MenuList-BNsfdwUB.js";import"./CompositeItem-DEGlc1mA.js";import"./useCompositeItem-DbhrgGx8.js";import"./useTriggerFocusGuards-X6mLSGWk.js";import"./filter-Gbh1K8od.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-zWDKtYla.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
