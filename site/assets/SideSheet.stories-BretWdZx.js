import{j as e,r as i}from"./iframe-5QSDXv4I.js";/* empty css                      */import{B as S}from"./button-CQJF6hFj.js";import{I as O}from"./input-Ctkkppbo.js";import{S as R}from"./side-sheet-CZiIp417.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BWY0TfhF.js";import"./useRender-K7g8eDsE.js";import"./useRenderElement-BSKaawJZ.js";import"./Indicator-BIm6w32O.js";import"./cn-a2cGjBH1.js";import"./Button-BoYf5TLQ.js";import"./useButton-DGuC7t7a.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DXNOcR2g.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CfBNPL6t.js";import"./createLucideIcon-B0LATc6u.js";import"./field-presentation-D-HiPOYZ.js";/* empty css                    *//* empty css                            */import"./numeric-defaults-Da8AK_45.js";import"./sheet-Bf3ri2cQ.js";/* empty css                 */import"./overlay-dialog-DL1rvfik.js";import"./overlay-events-CMb4Guca.js";import"./as-child-button-Bgl0-RNo.js";import"./AlertDialogTrigger-Z-F0QTEy.js";import"./DialogTrigger-BOL3_FsV.js";import"./useOpenInteractionType-BDkGZGjB.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DX0UUkDV.js";import"./useOnMount-BnGMAJpP.js";import"./useAnimationFrame-S99RLuN1.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CG0Y7ktm.js";import"./index-CVO9Hsgf.js";import"./index-DZLiKZ1P.js";import"./reason-parts-C0VYfhX_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BqwbDGdv.js";import"./with-selector-C2UiKt2V.js";import"./useValueAsRef-BqOXz-Sd.js";import"./FloatingRootStore-CzTdHmu1.js";import"./useOpenChangeComplete-CumvkbLi.js";import"./useTransitionStatus-BCFY-7cj.js";import"./useValueChanged-HO2m8Cb4.js";import"./store-Df40xXOE.js";import"./useBaseUiId-CneiHNAg.js";import"./composite-DrRmP47D.js";import"./inertValue-2HIy9nI7.js";import"./usePopupHandleStore-BWFh4yVz.js";import"./DialogRoot-C22YsNpM.js";import"./x-C-lyNFQo.js";import"./enums-DAK-Gtks.js";import"./tooltip-core-Bgi_6w0_.js";import"./tooltip-DBcfeD8m.js";import"./overlay-anchored-WhH_4kCi.js";import"./TooltipProvider-CzNRARRS.js";import"./safePolygon-DFt0-jeU.js";import"./useFocus-Cx3IuI7G.js";import"./FloatingPortalLite-DjvnnKzY.js";import"./usePositioner-Clise7ZY.js";import"./DirectionContext-D9IJpZG1.js";import"./PopoverPopup-DxpmreOk.js";import"./useTriggerFocusGuards-mDDtbcAp.js";import"./useTriggerSwitchTransition-A2Y0Clku.js";import"./useAnchoredPopupScrollLock-DTax4CJX.js";import"./ToolbarRootContext-BlorhNqh.js";import"./PreviewCardPopup-C15F6Qtw.js";import"./use-group-length-CA0dKVMe.js";import"./useTranslation-BQeVKSBp.js";import"./panel-left-D6P6jI-H.js";import"./square-pen-BYxae3GM.js";import"./external-link-B8yANuYe.js";const{expect:C,userEvent:s,waitFor:P,within:d}=__STORYBOOK_MODULE_TEST__;function F(t){const r=i.useId(),[a,n]=i.useState(t.open),[w,p]=i.useState(t.expanded??!1),[E,k]=i.useState("Oat drink"),[N,j]=i.useState("No changes saved.");return i.useEffect(()=>n(t.open),[t.open]),i.useEffect(()=>p(t.expanded??!1),[t.expanded]),e.jsxs("div",{className:"pf-story-regular-stack",children:[e.jsx(S,{onClick:()=>n(!0),children:"Open details sheet"}),e.jsx("p",{role:"status",className:"pf-story-note",children:N}),e.jsx(R,{...t,open:a,expanded:w,onOpenChange:o=>{n(o),t.onOpenChange?.(o)},onExpandedChange:o=>{p(o),t.onExpandedChange?.(o)},onExpandButtonClick:()=>{p(!w),t.onExpandButtonClick?.()},onCancel:()=>{n(!1),t.onCancel()},expandedContent:t.expandedContent&&e.jsxs("div",{className:"pf-story-side-sheet-panel-content",children:[e.jsx("h2",{className:"pf-story-heading-weight",children:"Related specifications"}),e.jsx("p",{className:"pf-story-note",children:"Expanded content belongs to the caller. Width and side are configured on SideSheet."}),e.jsx(S,{variant:"outline",onClick:()=>p(!1),children:"Close expanded panel"}),e.jsx(S,{variant:"outline",onClick:()=>n(!1),children:"Close entire sheet"})]}),children:e.jsxs("form",{id:`form_${t.formName}`,className:"pf-story-side-sheet-panel-body",onSubmit:o=>{o.preventDefault(),j(`Saved ${E}.`),n(!1)},children:[e.jsxs("label",{htmlFor:r,className:"pf-story-side-sheet-field",children:[e.jsx("span",{className:"pf-story-field-label",children:"Formula name"}),e.jsx(O,{id:r,value:E,onChange:o=>k(o.target.value)})]}),e.jsx("p",{className:"pf-story-note",children:"The footer submit button targets this form by its form_ prefix plus formName. A real host supplies its own body and handles cancellation."})]})})]})}const ot={title:"Components/Overlays/Side Sheet",component:R,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Application sheet with a fixed base column, optional expandable panel, custom header/footer slots and externally associated form submission. open/onOpenChange belongs to the host. expanded/onExpandedChange can control the second panel; header expansion uses onExpandButtonClick while the footer requests expanded=true. The fixture connects both intentionally. Expanded panels may appear on either side, occupy the full body when hideBase=true, or retain a collapsed navigation strip. Pixel widths remain the existing public API. This overlay is best inspected in a standalone canvas at desktop and narrow widths."}}},args:{open:!1,expanded:!1,title:"Formula details",subtitle:"Draft",description:"Review and edit the formula metadata.",formName:"side-sheet-example",children:null,onCancel:()=>{},submitButtonText:"Save details",cancelButtonText:"Cancel",expandButtonText:"Show specifications",expandedContent:e.jsx("span",{children:"Enabled"}),baseMaxWidthPx:560,expandedMaxWidthPx:1e3,expandPanelWidthPx:440,expandedContentSide:"right",hideFooter:!1,hasDefaultActions:!0,showCloseButton:!0,headerWrap:!0,hideCollapseButton:!0,hideBase:!1,disableExpandButton:!1,hideExpandButton:!1,disableSubmitButton:!1,disableCancelButton:!1},argTypes:{headerWrap:{control:"boolean"},open:{control:"boolean"},expanded:{control:"boolean"},title:{control:"text"},subtitle:{control:"text"},description:{control:"text"},expandedContentSide:{control:"select",options:["left","right"]},contentInset:{control:"select",options:["default","flush"]},paneInset:{control:"select",options:["default","compact"],description:"Flush sheets use a 24px header and SideSheetPaneInset gutter by default. Compact aligns both at 16px. See Product examples / Feedback / Notes side sheet for the split reader."},baseMaxWidthPx:{control:{type:"number",min:280}},expandedMaxWidthPx:{control:"number"},expandPanelWidthPx:{control:{type:"number",min:200}},expandedContent:{control:!1},children:{control:!1},actionButtons:{control:!1},customHeader:{control:!1},customSubmitButton:{control:!1},collapsedBase:{control:!1},onOpenChange:{action:"open changed"},onExpandedChange:{action:"expanded changed"},onCancel:{action:"cancel"},onExpandButtonClick:{action:"header expansion"}},render:t=>e.jsx("div",{className:"pf-story-panel-content",children:e.jsx(F,{...t})})},c={},m={args:{title:"Organic cocoa powder supplier specification and allergen declaration.pdf",subtitle:void 0,description:void 0,headerWrap:!1,hideExpandButton:!0,expanded:!0,expandedContentSide:"left",contentInset:"flush",paneInset:"compact"}},u={args:{expandedContent:void 0}},h={args:{expanded:!0,expandedContentSide:"left"}},x={args:{expanded:!0,hideBase:!0}},l={args:{expanded:!0,hideBase:!0,collapsedBase:e.jsx("span",{className:"pf-story-side-sheet-vertical-tab-label",children:"Formula list"})}},f={args:{...l.args,contentInset:"flush",paneInset:"compact",collapsedWidth:"preserve",baseMaxWidthPx:350,expandedMaxWidthPx:900,expandPanelWidthPx:800,collapsedBaseWidthPx:52}},g={args:{hideFooter:!0,hideExpandButton:!0,description:"Footerless sheet shell; the host still owns the body interaction."}},y={args:{disableSubmitButton:!0,disableCancelButton:!0,disableExpandButton:!0,disableExpandButtonText:"Select a specification first"}},b={args:{customHeader:e.jsxs("div",{children:[e.jsx("strong",{children:"Formula workspace"}),e.jsx("p",{className:"pf-story-note",children:"Custom header slot"})]}),hasDefaultActions:!1,hideExpandButton:!0,stretchActionButtons:!0,actionButtons:e.jsxs("div",{className:"pf-story-side-sheet-header",children:[e.jsx("span",{className:"pf-story-side-sheet-header-label",children:"Draft changes"}),e.jsx(S,{type:"submit",form:"form_side-sheet-example",children:"Save custom action"})]})}},B={play:async({canvasElement:t})=>{const r=d(t);await s.click(r.getByRole("button",{name:"Open details sheet"}));const a=d(await d(document.body).findByRole("dialog")),n=a.getByRole("textbox",{name:"Formula name"});await s.clear(n),await s.type(n,"Barley drink"),await s.click(a.getByRole("button",{name:"Save details"})),await P(()=>C(r.getByRole("status")).toHaveTextContent("Saved Barley drink."))}},v={play:async({canvasElement:t})=>{const r=d(t);await s.click(r.getByRole("button",{name:"Open details sheet"}));const a=d(await d(document.body).findByRole("dialog"));await s.click(a.getAllByRole("button",{name:"Show specifications"})[0]),await C(a.getByRole("heading",{name:"Related specifications"})).toBeVisible(),await s.click(a.getByRole("button",{name:"Close expanded panel"})),await C(a.queryByRole("heading",{name:"Related specifications"})).toBeNull(),await s.click(a.getAllByRole("button",{name:"Close"})[0])}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:"{}",...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Organic cocoa powder supplier specification and allergen declaration.pdf",
    subtitle: undefined,
    description: undefined,
    headerWrap: false,
    hideExpandButton: true,
    expanded: true,
    expandedContentSide: "left",
    contentInset: "flush",
    paneInset: "compact"
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    expandedContent: undefined
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    expandedContentSide: "left"
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true
  }
}`,...x.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true,
    collapsedBase: <span className="pf-story-side-sheet-vertical-tab-label">
        Formula list
      </span>
  }
}`,...l.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...CollapsedNavigationStrip.args,
    contentInset: "flush",
    paneInset: "compact",
    collapsedWidth: "preserve",
    baseMaxWidthPx: 350,
    expandedMaxWidthPx: 900,
    expandPanelWidthPx: 800,
    collapsedBaseWidthPx: 52
  }
}`,...f.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    hideFooter: true,
    hideExpandButton: true,
    description: "Footerless sheet shell; the host still owns the body interaction."
  }
}`,...g.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    disableSubmitButton: true,
    disableCancelButton: true,
    disableExpandButton: true,
    disableExpandButtonText: "Select a specification first"
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    customHeader: <div>
        <strong>Formula workspace</strong>
        <p className="pf-story-note">Custom header slot</p>
      </div>,
    hasDefaultActions: false,
    hideExpandButton: true,
    stretchActionButtons: true,
    actionButtons: <div className="pf-story-side-sheet-header">
        <span className="pf-story-side-sheet-header-label">Draft changes</span>
        <Button type="submit" form="form_side-sheet-example">
          Save custom action
        </Button>
      </div>
  }
}`,...b.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open details sheet"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    const input = dialog.getByRole("textbox", {
      name: "Formula name"
    });
    await userEvent.clear(input);
    await userEvent.type(input, "Barley drink");
    await userEvent.click(dialog.getByRole("button", {
      name: "Save details"
    }));
    await waitFor(() => expect(canvas.getByRole("status")).toHaveTextContent("Saved Barley drink."));
  }
}`,...B.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Open details sheet"
    }));
    const dialog = within(await within(document.body).findByRole("dialog"));
    await userEvent.click(dialog.getAllByRole("button", {
      name: "Show specifications"
    })[0]);
    await expect(dialog.getByRole("heading", {
      name: "Related specifications"
    })).toBeVisible();
    await userEvent.click(dialog.getByRole("button", {
      name: "Close expanded panel"
    }));
    await expect(dialog.queryByRole("heading", {
      name: "Related specifications"
    })).toBeNull();
    await userEvent.click(dialog.getAllByRole("button", {
      name: "Close"
    })[0]);
  }
}`,...v.parameters?.docs?.source}}};const st=["Playground","SingleLineHeader","BaseOnly","ExpandedOnLeft","ExpandedOnly","CollapsedNavigationStrip","CompactPreservedStrip","Footerless","DisabledActions","CustomHeaderAndFooter","SubmitAssociatedForm","ExpandAndCollapse"];export{u as BaseOnly,l as CollapsedNavigationStrip,f as CompactPreservedStrip,b as CustomHeaderAndFooter,y as DisabledActions,v as ExpandAndCollapse,h as ExpandedOnLeft,x as ExpandedOnly,g as Footerless,c as Playground,m as SingleLineHeader,B as SubmitAssociatedForm,st as __namedExportsOrder,ot as default};
