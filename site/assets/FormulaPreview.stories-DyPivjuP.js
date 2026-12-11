import{j as t}from"./iframe-B4BdfQBA.js";import{r as w}from"./ai-output-C6qiXL02.js";import{b as v,F as f,c as h}from"./FormulaMentionInlineChip-Ot1EJpAt.js";import{B as b}from"./button-BVCrQMNx.js";import"./preload-helper-PPVm8Dsz.js";import"./apiUrl-CND01Ggy.js";import"./delay-6mMdpOw-.js";import"./isObject-DVTTJpIa.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./dialog-CgnjchvA.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CeXDzjZ6.js";import"./overlay-events-Dnx9G4pZ.js";import"./as-child-button-BYmGUtW1.js";import"./AlertDialogTrigger-Dz2Vt497.js";import"./DialogTrigger-CYgT4yQ7.js";import"./useIsoLayoutEffect-BJpzyjzQ.js";import"./useRenderElement-CVxfnyqj.js";import"./useOpenInteractionType-DKKuKR8H.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-C6gdyq4Y.js";import"./useOnMount-CW3Z-NzT.js";import"./useAnimationFrame-B676us_p.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DptVFu7N.js";import"./index-BQgveM4f.js";import"./index-50NGX1u8.js";import"./reason-parts-B6X2HZDO.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Cbp8w16m.js";import"./with-selector-DwY8Qywx.js";import"./useValueAsRef-ClK0uMSB.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-D5beu6rf.js";import"./useOpenChangeComplete-CI5Ki2y6.js";import"./useTransitionStatus-Cr1CCw_v.js";import"./useValueChanged-DPB-_xZE.js";import"./store-DZUCtK3p.js";import"./useButton-ESafTFuD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BAnFmaxP.js";import"./composite-DrRmP47D.js";import"./inertValue-DNRjN2_8.js";import"./usePopupHandleStore-msGkTmz3.js";import"./DialogRoot-DItoA7Sy.js";import"./x-DMb8dTV9.js";import"./createLucideIcon-CzMKIvx-.js";import"./badge-Cr9d-31J.js";import"./index-B8k91cqS.js";import"./helpers-BUPkAPg2.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./useTranslation-CmnMyrv7.js";import"./accordion-CxUzkXPM.js";import"./accordion-CFnXexXj.js";import"./slot-C11MaB_Z.js";import"./useRender-DsPS58qr.js";import"./roving-focus-0SK5-Aqb.js";import"./AccordionPanel-CGlTs2TV.js";import"./useControlled-zlDllrPw.js";import"./CompositeList-szyfOID_.js";import"./useCompositeListItem-MN-W6qhh.js";import"./useCollapsiblePanel-dHhWqDFP.js";import"./chevron-down-DEQqAdOO.js";import"./skeleton-tJDbggMC.js";import"./use-api-Bw-yh5N7.js";import"./store-BCNjBhs6.js";import"./index-BQtWxsvZ.js";import"./enums-CCH1aNFi.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DJ0-Ez_R.js";import"./scale-BSRbbMTf.js";import"./flask-conical-BGiauGy7.js";import"./square-pen-CtqggvWG.js";import"./index-Ce-MCadu.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./jsonApiHandler-CZTjo3tU.js";import"./request-BIn9gOEC.js";import"./trackPosthogEvent-CuNsVqRR.js";import"./package-x-CVv2PC97.js";import"./arrow-up-right-dH-Y50D2.js";import"./chunk-WWGJGFF6-Dwz0byE0.js";import"./badge-CgMRT8j1.js";import"./cn-M6QGW1UD.js";import"./Indicator-BanDuxWY.js";import"./Button-DQvJx8No.js";import"./loader-circle-C1yNqlV4.js";const{expect:a,userEvent:y,within:i}=__STORYBOOK_MODULE_TEST__;function x({surface:e,formulaId:r,formulaName:o}){return t.jsx("div",{className:"pf-story-ai-assistant-formula-preview-frame",children:e==="preview"?t.jsx(h,{formulaId:r||null}):e==="inline"?t.jsxs("p",{children:["Compare against"," ",t.jsx(v,{formulaId:r||null,formulaName:o}),"."]}):t.jsx(f,{formulaId:r||null,formulaName:o,children:t.jsx(b,{children:"Open recipe preview"})})})}const pr={title:"Patterns/ProxyAI/Formula mentions and preview",id:"patterns-ai-formula-mentions-and-preview",component:x,subcomponents:{FormulaMentionPreview:h,FormulaMentionDialog:f,FormulaMentionInlineChip:v},tags:["autodocs"],args:{surface:"inline",formulaId:"1042",formulaName:"Oat cocoa drink"},argTypes:{surface:{control:"inline-radio",options:["inline","dialog","preview"]},formulaId:{control:"text"},formulaName:{control:"text"}},parameters:{msw:{handlers:w()},docs:{description:{component:`The real inline mention button opens FormulaMentionDialog; the same FormulaMentionPreview is also available as a read-only embedded view. The source currently uses click/dialog resolution, not an invented hover card. The hook loads formula, initial ingredients, processing steps and yields, then related equipment variables and weight/cost totals. Local JSON:API handlers preserve those request boundaries and response shape.

### API and states
formulaId is a string or null; null gives details-unavailable content without a request. formulaName names the dialog and mention. Dialog children must accept the shared DialogTrigger asChild props. Ready, pending, empty and error examples use actual responses; the processing example contains a mixing step. Open recipe links to the source's existing \`/formulas/{id}\` route in a new tab. No recipe is saved or applied.

### Accessibility and host obligations
The inline button is named by the recipe, the modal is titled and scroll capped, and the shared Base UI dialog adapter owns Escape/focus return. Keep ingredients and processing details read-only. Yield/cost values are explicit finite sample responses, not client-calculated authoritative results. Keyboard and click dismissal are exercised; server calculations and browser downloading remain integration responsibilities.`}}}},s={},p={play:async({canvasElement:e})=>{const r=i(e).getByRole("button",{name:"@Oat cocoa drink"});await a(r).toHaveAttribute("data-variant","secondary"),r.focus(),await y.keyboard("{Enter}");const o=i(await i(document.body).findByRole("dialog"));await a(await o.findByText("Oat flour")).toBeVisible(),await a(await o.findByText("Mix beverage")).toBeVisible(),await y.keyboard("{Escape}"),await a(i(document.body).queryByRole("dialog")).not.toBeInTheDocument(),await a(r).toHaveFocus()}},m={args:{surface:"preview"},play:async({canvasElement:e})=>{await a(await i(e).findByText("Mix beverage")).toBeVisible()}},c={args:{surface:"preview"},parameters:{msw:{handlers:w("loading")}}},l={args:{surface:"preview"},parameters:{msw:{handlers:w("error")}},play:async({canvasElement:e})=>{await a(await i(e).findByText("Local recipe preview unavailable")).toBeVisible()}},d={args:{surface:"preview"},parameters:{msw:{handlers:w("empty")}}},u={args:{surface:"preview",formulaId:""}},g={args:{surface:"dialog"},parameters:{docs:{description:{story:"Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."}}}},n={args:{surface:"preview"}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const mention = within(canvasElement).getByRole("button", {
      name: "@Oat cocoa drink"
    });
    await expect(mention).toHaveAttribute("data-variant", "secondary");
    mention.focus();
    await userEvent.keyboard("{Enter}");
    const dialog = within(await within(document.body).findByRole("dialog"));
    await expect(await dialog.findByText("Oat flour")).toBeVisible();
    await expect(await dialog.findByText("Mix beverage")).toBeVisible();
    await userEvent.keyboard("{Escape}");
    await expect(within(document.body).queryByRole("dialog")).not.toBeInTheDocument();
    await expect(mention).toHaveFocus();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Mix beverage")).toBeVisible();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("loading")
    }
  }
}`,...c.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("error")
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(await within(canvasElement).findByText("Local recipe preview unavailable")).toBeVisible();
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  },
  parameters: {
    msw: {
      handlers: recipePreviewHandlers("empty")
    }
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview",
    formulaId: ""
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "dialog"
  },
  parameters: {
    docs: {
      description: {
        story: "Trigger → titled modal → formula details → initial ingredients → processing steps → source-recipe link. Open the real modal to inspect its sections."
      }
    }
  }
}`,...g.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "preview"
  }
}`,...n.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...n.parameters?.docs?.description}}};const mr=["Playground","OpenMention","Processing","Loading","Error","Empty","NoIdentifier","Anatomy","AnatomyPreview"];export{g as Anatomy,n as AnatomyPreview,d as Empty,l as Error,c as Loading,u as NoIdentifier,p as OpenMention,s as Playground,m as Processing,mr as __namedExportsOrder,pr as default};
