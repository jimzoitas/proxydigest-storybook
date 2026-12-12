import{j as e,r}from"./iframe-DdmS-fNz.js";/* empty css                      */import{B as b}from"./button-g6aL5LGX.js";import{I as N}from"./input-YZpUIv4X.js";import{S}from"./side-sheet-CGgdRJDJ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B8CyMhWz.js";import"./useRender-DRNtooV5.js";import"./useRenderElement-BMpJ4-5r.js";import"./Indicator-Cv9QlQjs.js";import"./cn-a2cGjBH1.js";import"./Button-D8YUXeYk.js";import"./useButton-BXd4vNVj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-RMskxaMV.js";import"./createLucideIcon-sZc0XTcT.js";import"./field-presentation-DIdcWV8r.js";/* empty css                    *//* empty css                            */import"./numeric-defaults-RYMSUR0g.js";import"./sheet-G3zxKyyr.js";/* empty css                 */import"./overlay-dialog-BgxUIC26.js";import"./overlay-events-DWsxR_NU.js";import"./as-child-button-x2oI9iym.js";import"./AlertDialogTrigger-BgwS_XJo.js";import"./DialogTrigger-C33HvwpQ.js";import"./useOpenInteractionType-DYBqTGKi.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-DwSALQWL.js";import"./useOnMount--sR7I9EZ.js";import"./useAnimationFrame-BxQCaqRs.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BjOdhpGl.js";import"./index-BrZxfEcW.js";import"./index-9ewbYbSk.js";import"./reason-parts-DEDLZVwP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-96i-_HtU.js";import"./with-selector-DKfxw9IY.js";import"./useValueAsRef-owg3GzKX.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-WyvrXHat.js";import"./useOpenChangeComplete-DnMIqHce.js";import"./useTransitionStatus-rFGGVKUU.js";import"./useValueChanged-Caa-4-pt.js";import"./store-C_mmBHP9.js";import"./useBaseUiId-B7-HydOK.js";import"./composite-DrRmP47D.js";import"./inertValue-DkJS263h.js";import"./usePopupHandleStore-Bk79M0hE.js";import"./DialogRoot-DPeX6Nvb.js";import"./x-CNr1H2PK.js";import"./enums-FVzv_GP8.js";import"./tooltip-core-DIWri2OU.js";import"./tooltip-DGqNeMzm.js";import"./overlay-anchored-BbdRVO5o.js";import"./TooltipProvider-BWKaQqUC.js";import"./safePolygon-DwwnlKNs.js";import"./useFocus-BSf_NRRB.js";import"./FloatingPortalLite-BUSw-vav.js";import"./usePositioner-CktyjnpB.js";import"./DirectionContext-YCngWWIw.js";import"./PopoverPopup-yUutKHJ2.js";import"./useTriggerFocusGuards-CBYNRgm3.js";import"./useTriggerSwitchTransition-CokvKyx1.js";import"./useAnchoredPopupScrollLock-vXgUsgqS.js";import"./ToolbarRootContext-B7pQBrDG.js";import"./PreviewCardPopup-DdoDvMtN.js";import"./use-group-length-CbbMj1nT.js";import"./useTranslation-CgFcuHSU.js";import"./panel-left-BR5fetHC.js";import"./square-pen-BKdSfojZ.js";import"./external-link-wrroSi8T.js";const{expect:v,userEvent:s,waitFor:j,within:l}=__STORYBOOK_MODULE_TEST__;function O(t){const i=r.useId(),[a,n]=r.useState(t.open),[C,d]=r.useState(t.expanded??!1),[w,E]=r.useState("Oat drink"),[R,k]=r.useState("No changes saved.");return r.useEffect(()=>n(t.open),[t.open]),r.useEffect(()=>d(t.expanded??!1),[t.expanded]),e.jsxs("div",{className:"pf-story-regular-stack",children:[e.jsx(b,{onClick:()=>n(!0),children:"Open details sheet"}),e.jsx("p",{role:"status",className:"pf-story-note",children:R}),e.jsx(S,{...t,open:a,expanded:C,onOpenChange:o=>{n(o),t.onOpenChange?.(o)},onExpandedChange:o=>{d(o),t.onExpandedChange?.(o)},onExpandButtonClick:()=>{d(!C),t.onExpandButtonClick?.()},onCancel:()=>{n(!1),t.onCancel()},expandedContent:t.expandedContent&&e.jsxs("div",{className:"pf-story-side-sheet-panel-content",children:[e.jsx("h2",{className:"pf-story-heading-weight",children:"Related specifications"}),e.jsx("p",{className:"pf-story-note",children:"Expanded content belongs to the caller. Width and side are configured on SideSheet."}),e.jsx(b,{variant:"outline",onClick:()=>d(!1),children:"Close expanded panel"}),e.jsx(b,{variant:"outline",onClick:()=>n(!1),children:"Close entire sheet"})]}),children:e.jsxs("form",{id:`form_${t.formName}`,className:"pf-story-side-sheet-panel-body",onSubmit:o=>{o.preventDefault(),k(`Saved ${w}.`),n(!1)},children:[e.jsxs("label",{htmlFor:i,className:"pf-story-side-sheet-field",children:[e.jsx("span",{className:"pf-story-field-label",children:"Formula name"}),e.jsx(N,{id:i,value:w,onChange:o=>E(o.target.value)})]}),e.jsx("p",{className:"pf-story-note",children:"The footer submit button targets this form by its form_ prefix plus formName. A real host supplies its own body and handles cancellation."})]})})]})}const nt={title:"Components/Overlays/Side Sheet",component:S,tags:["autodocs"],parameters:{layout:"fullscreen",docs:{description:{component:"Application sheet with a fixed base column, optional expandable panel, custom header/footer slots and externally associated form submission. open/onOpenChange belongs to the host. expanded/onExpandedChange can control the second panel; header expansion uses onExpandButtonClick while the footer requests expanded=true. The fixture connects both intentionally. Expanded panels may appear on either side, occupy the full body when hideBase=true, or retain a collapsed navigation strip. Pixel widths remain the existing public API. This overlay is best inspected in a standalone canvas at desktop and narrow widths."}}},args:{open:!1,expanded:!1,title:"Formula details",subtitle:"Draft",description:"Review and edit the formula metadata.",formName:"side-sheet-example",children:null,onCancel:()=>{},submitButtonText:"Save details",cancelButtonText:"Cancel",expandButtonText:"Show specifications",expandedContent:e.jsx("span",{children:"Enabled"}),baseMaxWidthPx:560,expandedMaxWidthPx:1e3,expandPanelWidthPx:440,expandedContentSide:"right",hideFooter:!1,hasDefaultActions:!0,showCloseButton:!0,hideCollapseButton:!0,hideBase:!1,disableExpandButton:!1,hideExpandButton:!1,disableSubmitButton:!1,disableCancelButton:!1},argTypes:{open:{control:"boolean"},expanded:{control:"boolean"},title:{control:"text"},subtitle:{control:"text"},description:{control:"text"},expandedContentSide:{control:"select",options:["left","right"]},baseMaxWidthPx:{control:{type:"number",min:280}},expandedMaxWidthPx:{control:"number"},expandPanelWidthPx:{control:{type:"number",min:200}},expandedContent:{control:!1},children:{control:!1},actionButtons:{control:!1},customHeader:{control:!1},customSubmitButton:{control:!1},collapsedBase:{control:!1},onOpenChange:{action:"open changed"},onExpandedChange:{action:"expanded changed"},onCancel:{action:"cancel"},onExpandButtonClick:{action:"header expansion"}},render:t=>e.jsx("div",{className:"pf-story-panel-content",children:e.jsx(O,{...t})})},p={},c={args:{expandedContent:void 0}},m={args:{expanded:!0,expandedContentSide:"left"}},u={args:{expanded:!0,hideBase:!0}},h={args:{expanded:!0,hideBase:!0,collapsedBase:e.jsx("span",{className:"pf-story-side-sheet-vertical-tab-label",children:"Formula list"})}},x={args:{hideFooter:!0,hideExpandButton:!0,description:"Footerless sheet shell; the host still owns the body interaction."}},f={args:{disableSubmitButton:!0,disableCancelButton:!0,disableExpandButton:!0,disableExpandButtonText:"Select a specification first"}},y={args:{customHeader:e.jsxs("div",{children:[e.jsx("strong",{children:"Formula workspace"}),e.jsx("p",{className:"pf-story-note",children:"Custom header slot"})]}),hasDefaultActions:!1,hideExpandButton:!0,stretchActionButtons:!0,actionButtons:e.jsxs("div",{className:"pf-story-side-sheet-header",children:[e.jsx("span",{className:"pf-story-side-sheet-header-label",children:"Draft changes"}),e.jsx(b,{type:"submit",form:"form_side-sheet-example",children:"Save custom action"})]})}},g={play:async({canvasElement:t})=>{const i=l(t);await s.click(i.getByRole("button",{name:"Open details sheet"}));const a=l(await l(document.body).findByRole("dialog")),n=a.getByRole("textbox",{name:"Formula name"});await s.clear(n),await s.type(n,"Barley drink"),await s.click(a.getByRole("button",{name:"Save details"})),await j(()=>v(i.getByRole("status")).toHaveTextContent("Saved Barley drink."))}},B={play:async({canvasElement:t})=>{const i=l(t);await s.click(i.getByRole("button",{name:"Open details sheet"}));const a=l(await l(document.body).findByRole("dialog"));await s.click(a.getAllByRole("button",{name:"Show specifications"})[0]),await v(a.getByRole("heading",{name:"Related specifications"})).toBeVisible(),await s.click(a.getByRole("button",{name:"Close expanded panel"})),await v(a.queryByRole("heading",{name:"Related specifications"})).toBeNull(),await s.click(a.getAllByRole("button",{name:"Close"})[0])}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    expandedContent: undefined
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    expandedContentSide: "left"
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true
  }
}`,...u.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    expanded: true,
    hideBase: true,
    collapsedBase: <span className="pf-story-side-sheet-vertical-tab-label">
        Formula list
      </span>
  }
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    hideFooter: true,
    hideExpandButton: true,
    description: "Footerless sheet shell; the host still owns the body interaction."
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    disableSubmitButton: true,
    disableCancelButton: true,
    disableExpandButton: true,
    disableExpandButtonText: "Select a specification first"
  }
}`,...f.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};const ot=["Playground","BaseOnly","ExpandedOnLeft","ExpandedOnly","CollapsedNavigationStrip","Footerless","DisabledActions","CustomHeaderAndFooter","SubmitAssociatedForm","ExpandAndCollapse"];export{c as BaseOnly,h as CollapsedNavigationStrip,y as CustomHeaderAndFooter,f as DisabledActions,B as ExpandAndCollapse,m as ExpandedOnLeft,u as ExpandedOnly,x as Footerless,p as Playground,g as SubmitAssociatedForm,ot as __namedExportsOrder,nt as default};
