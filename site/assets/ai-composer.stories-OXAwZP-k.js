import{j as e,r as m}from"./iframe-BBISzmCI.js";import{A as v,a as B,b as C}from"./ai-composer-BcqzR_2U.js";import{P as R,a as E,b as k}from"./prompt-input-Byu3V1DW.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CC34Mros.js";import"./preload-helper-PPVm8Dsz.js";import"./button-Cn_tPoD8.js";import"./indicator-Cvi9FYG6.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-JaNEqThB.js";import"./useButton-TGvxt90D.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-K9V8E-lb.js";import"./useRenderElement-wfMbnF1W.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DDITVl-3.js";import"./createLucideIcon-D50Xmh0v.js";import"./square-C55Rf_ci.js";import"./arrow-up-B1wg-Yvu.js";import"./select-BJEVv-yz.js";/* empty css                    */import"./chevron-down-BnyrXYkX.js";import"./floating-BNEmHnI0.js";import"./check-BvM7-eVj.js";import"./icon-UXBazCzf.js";import"./SelectSeparator-CK2xFkB5.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Dm7idFrC.js";import"./reason-parts-CFO_jWR0.js";import"./FloatingRootStore-CGlYY8rR.js";import"./useOpenChangeComplete-BSeGJYrr.js";import"./index-C83iShbw.js";import"./index-DRdgurV_.js";import"./useAnimationFrame-c7pv5sj5.js";import"./useOnMount-BYuI2ix4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-Bb1K8Hvp.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BJdr7SDW.js";import"./with-selector-CUXCYE9F.js";import"./useTimeout-D3SxpvOQ.js";import"./useTransitionStatus-BH9lDyop.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BMNC4SoG.js";import"./useValueAsRef-DD6NltCK.js";import"./useSetFieldFocused--Xi4dqEj.js";import"./useBaseUiId-DG92bvco.js";import"./getPseudoElementBounds-Cq8pzmJ9.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DHm8UtBL.js";import"./useOpenInteractionType-BXiGD8up.js";import"./useTypeahead-DGxfa-W2.js";import"./inertValue-DMeClmT9.js";import"./CompositeList-DfqJSdnS.js";import"./useCompositeListItem-BZmXtD-P.js";import"./usePositioner-CCmMOhSP.js";import"./DirectionContext-CiKaytIZ.js";import"./useAnchoredPopupScrollLock-NqY1SE6R.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-7bK4gPkt.js";import"./composite-DrRmP47D.js";import"./CSPContext-CVGcteo_.js";import"./sparkles-BTWCW9Md.js";import"./text-CTQklgS1.js";import"./tooltip-CTZJKCxP.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BZBe7xgk.js";import"./store-PpR6QJfq.js";import"./safePolygon-Cj1t88F1.js";import"./useFocus-CWsz9ea7.js";import"./usePopupHandleStore-Dri5qEKt.js";import"./FloatingPortalLite-Boa3lr_3.js";import"./useRender-D5pxNUx1.js";import"./paperclip-DRwTM6Xd.js";import"./plus-DUPugCju.js";import"./book-open-B5W_dhMu.js";import"./book-B1AotYRZ.js";import"./textarea-DOE98Huz.js";import"./menu-parts-DivDCdWU.js";import"./chevron-right-CAoMv52Z.js";import"./circle-CSJ8ljLZ.js";import"./MenuSubmenuTrigger-CMG3z8dc.js";import"./useTriggerSwitchTransition-BQk2s7FT.js";import"./getHighlightReason-KlNGAJAy.js";import"./Separator-L_Lw1MzD.js";import"./input-CtRo9kaA.js";import"./Input-59FL9uZO.js";import"./MenuList-Bn28Cy7M.js";import"./CompositeItem-DjrN8_rQ.js";import"./useCompositeItem-ClXZyPYd.js";import"./useTriggerFocusGuards-Cssjfa7u.js";import"./filter-BZfAinpT.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DnwTQt09.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
