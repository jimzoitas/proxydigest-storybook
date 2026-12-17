import{j as a}from"./iframe-BD2waNhn.js";/* empty css                      */import{u as d,q as l}from"./store-BPX0w-GB.js";import{B as v}from"./button-sQvSCoI3.js";import{A as c}from"./autosave-status-tPxKDB3w.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CGoQXMw2.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D777qOpF.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DLIQCZEP.js";import"./createLucideIcon-PwXM0laG.js";import"./scale-CEhOHa77.js";import"./flask-conical-D9Ezf3_g.js";import"./square-pen-CRf0VQTF.js";import"./index-CGAB7y6T.js";import"./index-B-BrVufA.js";import"./index-2jjsVgm-.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DXtHpjSk.js";import"./useRender-d2jbbT91.js";import"./useRenderElement--alhCZoI.js";import"./Indicator-BB8yPyNY.js";import"./cn-a2cGjBH1.js";import"./Button-ChaSppOF.js";import"./useButton-PN3D1Buh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-C9C7UpMD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Ds-LCrPr.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-45sSzw6o.js";import"./ReactStore-Ct5ltOk5.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-3SJbOl0o.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CEcGk5rx.js";import"./with-selector-CcFHducS.js";import"./FloatingRootStore-CShdPg6L.js";import"./useOpenChangeComplete-BtHbyXY6.js";import"./useAnimationFrame-wXGdSPdm.js";import"./useOnMount-iKa73IdU.js";import"./useTimeout-BD5VG56h.js";import"./useTransitionStatus-BaSC4M8s.js";import"./store-8KTvJWRm.js";import"./useValueAsRef-Bfi5QjcZ.js";import"./useBaseUiId-DTlDAW_s.js";import"./safePolygon-yXvJXQSi.js";import"./useFocus-CYM-h7oz.js";import"./usePopupHandleStore-C-t9O60c.js";import"./FloatingPortalLite-hhqiQbwy.js";import"./usePositioner-CD4wEun3.js";import"./DirectionContext-D4Hxc89L.js";import"./ProxyLoader-9Q2tDUHn.js";import"./numeric-defaults-C4vUe1JI.js";import"./useTranslation-BVTegaNH.js";import"./circle-check-Jw0T12n-.js";import"./circle-alert-CCQq8sdU.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
